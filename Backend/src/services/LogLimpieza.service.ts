import { QueryTypes } from 'sequelize';
import { sequelize } from '../config/databaseConvergente';

// Importamos tus servicios existentes
import { AbandonoService } from './Abandono.service';
import { AdmisionService } from './Admision.service';
import { AltaService } from './Alta.service';
import { AtencionService } from './Atencion.service';
import { CategorizacionService } from './Categorizacion.service';

export class LogLimpiezaService {
  
// Instanciamos los servicios (como lo haces en los controllers)
  private static abandonoSrv = new AbandonoService();
  private static admisionSrv = new AdmisionService();
  private static altaSrv = new AltaService();
  private static atencionSrv = new AtencionService();
  private static categSrv = new CategorizacionService();

public static iniciarWorker() {
    console.log('🔄 Worker de reintentos Convergente iniciado (Cada 5 min)');
    this.procesarPendientes(); // Ejecución inicial
    setInterval(() => this.procesarPendientes(), 300000);
  }
private static async procesarPendientes() {
    try {
        // Solo intentar registros que tengan menos de 10 fallos
        const pendientes: any[] = await sequelize.query(
            "SELECT TOP 100 * FROM LOG_CONVERGENTE_ERRORES WHERE LOG_Reintentos < 10 AND LOG_Estado_Envio != 'PROCESADO' ORDER BY LOG_Fecha_Error ASC",
            { type: QueryTypes.SELECT }
        );

      if (pendientes.length === 0) return;

      console.log(`🔎 Procesando ${pendientes.length} logs pendientes...`);

      for (const log of pendientes) {
        try {
          // Parseamos los parámetros (ej: RPA_FOR_NumerFormu=123&CON_CON_Codigo=...)
          const params = new URLSearchParams(log.LOG_Parametros);
          
          const exito = await this.ejecutarLogicaSegunEndpoint(log.LOG_Endpoint, params);

        if (exito) {
            // ✅ ÉXITO: Borramos el registro para mantener la tabla limpia
            await sequelize.query(
                'DELETE FROM LOG_CONVERGENTE_ERRORES WHERE LOG_Id = :id',
                { 
                replacements: { id: log.LOG_Id }, 
                type: QueryTypes.DELETE 
                }
            );
            console.log(`✅ Log ID ${log.LOG_Id} sincronizado y eliminado.`);
        } else {
            // ⚠️ FALLO LÓGICO (El SP devolvió false o no cumplió condiciones)
            throw new Error("La validación del servicio devolvió false");
        }

        } catch (error: any) {
            // ❌ FALLO DE RED O SQL: Actualizamos el registro para el próximo ciclo
            console.error(`❌ Error en reintento ID ${log.LOG_Id}: ${error.message}`);

            await sequelize.query(
                `UPDATE LOG_CONVERGENTE_ERRORES 
                    SET LOG_Reintentos = LOG_Reintentos + 1, 
                        LOG_Estado_Envio = 'PENDIENTE',
                        LOG_Error_Mensaje = :nuevoError
                    WHERE LOG_Id = :id`,
            { 
                replacements: { id: log.LOG_Id,nuevoError: `Fallo en reintento API: ${error.message}`}, 
                type: QueryTypes.UPDATE 
            }
            );
        }
      }
    } catch (err) {
      console.error('⚠️ Error en ciclo Worker:', err);
    }
  }

  private static async ejecutarLogicaSegunEndpoint(endpoint: string, p: URLSearchParams): Promise<boolean> {
    const url = endpoint.toLowerCase();

    // 1. ABANDONO
    if (url.includes('registrar-convergente-abandono')) {
      return await this.abandonoSrv.registrarAbandonoIngresarAbandonoUE(
        p.get('TAB_TipoFormuCodigo') || '',
        p.get('RPA_FOR_NumerFormu') || ''
      );
    }

    // 2. ADMISIÓN
    if (url.includes('registrar-convergente-admision')) {
      return await this.admisionSrv.registrarAdmisionGrabaFormNet(
        p.get('RPA_FOR_NumerFormu') || '',
        p.get('CON_CON_Codigo') || '',
        p.get('TAB_FormaPagoCodigo') || '',
        p.get('TAB_TipoBenefCodigo') || '',
        p.get('TAB_TipoFormuCodigo') || ''
      );
    }

    // 3. ALTA
    if (url.includes('registrar-convergente-alta')) {
      return await this.altaSrv.registrarAtencionIngresarCieDiez(
        p.get('PAC_HOJ_CodigDiagn') || '',
        p.get('RPA_FOR_NumerFormu') || '',
        p.get('RPA_FOR_TipoFormu') || ''
      );
    }

    // 4. CATEGORIZACIÓN
    if (url.includes('registrar-convergente-categorizacion')) {
      return await this.categSrv.registrarCategorizacion(
        p.get('NumeroDau') || '',
        p.get('Categorizacion') || '',
        p.get('RutCategorizador') || ''
      );
    }

    // 5. ATENCIÓN (Múltiples métodos)
    if (url.includes('atencion-patchindicacion')) {
      return await this.atencionSrv.registrarAtencionPatchIndicacion(p.get('numForm') || '');
    }

    if (url.includes('atencion-anamnesisnet')) {
      return await this.atencionSrv.registrarAtencionAnamnesisNet(
        p.get('TAB_TipoFormuCodigo') || '',
        p.get('NumeroDau') || ''
      );
    }

    if (url.includes('atencion-grabarregistro')) {
      return await this.atencionSrv.registrarAtencionGrabarRegistro(
        p.get('numerFormu') || '',
        p.get('horaD') || '',
        p.get('codRegistro') || '',
        p.get('tiporeg') || '',
        p.get('diagnostico') || ''
      );
    }

    if (url.includes('atencion-tipocama')) {
      return await this.atencionSrv.registrarAtencionTipoCama(
        p.get('RPA_TipoIndicacion') || '',
        p.get('RPA_FOR_NumerFormu') || ''
      );
    }

    if (url.includes('atencion-tipodau')) {
      return await this.atencionSrv.registrarAtencionTipoDau(
        p.get('RPA_ForTipoTiempo') || '',
        p.get('RPA_FOR_NumerFormu') || '',
        p.get('RPA_FOR_TipoFormu') || ''
      );
    }

    console.warn(`❓ Endpoint no reconocido en el mapeo: ${endpoint}`);
    return false;
  }
}