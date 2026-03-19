import { sequelize } from '../config/databaseConvergente';
import { QueryTypes } from 'sequelize';

export class AtencionService {

  public async obtenerTiempos(RPA_TipoIndicacion: string, RPA_FOR_NumerFormu: string): Promise<boolean> {
    try {
          const query = `SELECT 1 FROM RPA_ForTiempos  WHERE  RPA_FOR_TipoFormu  = '04' and  RPA_FOR_NumerFormu = :RPA_FOR_NumerFormu and  RPA_ForTipoTiempo  = :RPA_TipoIndicacion`;
          const resultado = (await sequelize.query(query, { type: QueryTypes.SELECT, replacements: { RPA_FOR_NumerFormu, RPA_TipoIndicacion } })) as any[];
          if (resultado.length > 0) {
            return true;
          }
          console.log(`ℹ️ Ocurrio un error al registrar la atención para el DAU: ${RPA_FOR_NumerFormu}`);
          return false;
    } catch (error: any) {
      console.error('❌ Error al registrar la atención:', error);
      throw new Error(`Error al registrar la atención: ${error.message}`);
    }
  }

    /**
 * Servicio para gestionar operaciones de Categorización
 * 
	DECLARE @fechaAtencion DATETIME 
		,@HoraAtencion VARCHAR(5)
	SET  @fechaAtencion = CONVERT(DATETIME,@fecha,103)
	SET  @HoraAtencion = SUBSTRING(CONVERT(VARCHAR,@fechaIndicacion,108),1,5)-- HH:MM
	EXEC [BD_ENTI_CORPORATIVA].[dbo].[INTEGRACION_CONVERGENTE_InsertarAtencionEventoUrgencia]
		@NumeroDau = @numForm	
		,@FechaAtencion = @fechaAtencion
		,@HoraAtencion = @HoraAtencion
		,@CodigoRegistro = NULL
		,@TipoRegistro = 'tratamiento'
 */
  public async registrarAtencionPatchIndicacion(numForm: string): Promise<boolean> {
    try {
      const fecha = new Date();
      const fechaAtencion = fecha.toISOString().slice(0, 10); // 2026-03-17
      const HoraAtencion = fecha.toTimeString().slice(0, 5);  // 14:35
      
      const query = `EXEC BD_ENTI_CORPORATIVA..INTEGRACION_CONVERGENTE_InsertarAtencionEventoUrgencia @NumeroDau=:numForm, @FechaAtencion=:fechaAtencion, @HoraAtencion=:HoraAtencion, @CodigoRegistro=NULL, @TipoRegistro='tratamiento'`;
      await sequelize.query(query, {replacements: { numForm, fechaAtencion, HoraAtencion}});
      console.log(`ℹ️ Atención registrada correctamente para el DAU: ${numForm}`);
      return true;
    } catch (error: any) {
      console.error('❌ Error al registrar la atención:', error);
      throw new Error(`Error al registrar la atención: ${error.message}`);
    }
  }
  
/**
  IF (@TAB_TipoFormuCodigo IN ('04'))-- SÓLO SI SE ACTUALIZA ES UN DAU.
  BEGIN
      DECLARE @fechaAtencion DATETIME 
      SET  @fechaAtencion = GETDATE()
      EXEC [BD_ENTI_CORPORATIVA].[dbo].[INTEGRACION_CONVERGENTE_InsertarAtencionEventoUrgencia]
          @NumeroDau = @RPA_FOR_NumerFormu	
          ,@FechaAtencion = @fechaAtencion
 */

  public async registrarAtencionAnamnesisNet(TAB_TipoFormuCodigo: string, NumeroDau: string): Promise<boolean> {
    try {
      const fechaAtencion = new Date();
      const fechaAtencionStr = fechaAtencion.toISOString().slice(0, 10); // 2026-03-17
      const tipoFormu = TAB_TipoFormuCodigo.trim();

      if (tipoFormu !== '04') {
          console.log(`ℹ️ El tipo de formulario no es 04: ${TAB_TipoFormuCodigo}`);
          return false;
      }

      const query = `EXEC BD_ENTI_CORPORATIVA..INTEGRACION_CONVERGENTE_InsertarAtencionEventoUrgencia @NumeroDau = :NumeroDau, @FechaAtencion = :fechaAtencionStr`;
      await sequelize.query(query, {replacements: { NumeroDau, fechaAtencionStr}});
      return true
    } catch (error: any) {
      console.error('❌ Error al registrar la atención:', error);
      throw new Error(`Error al registrar la atención: ${error.message}`);
    }
  }

/**
	IF (@tiporeg IN ('tratamiento','diagnostico'))-- SÓLO SI SE ACTUALIZA EL DIAGNOSTICO O SE REALIZA UN TRATAMIENTO Y NO SE HA REGISTRADO FECHA DE ATENCIÓN
	BEGIN
		DECLARE @fechaAtencion DATETIME 
		SET  @fechaAtencion = CONVERT(DATETIME,@fecha,103)
		EXEC [BD_ENTI_CORPORATIVA].[dbo].[INTEGRACION_CONVERGENTE_InsertarAtencionEventoUrgencia]
			@NumeroDau = @numerFormu	
			,@FechaAtencion = @fechaAtencion
			,@HoraAtencion = @horaD
			,@CodigoRegistro = @codRegistro
			,@TipoRegistro = @tiporeg
 */

  public async registrarAtencionGrabarRegistro(numerFormu: string, horaD: string, codRegistro:string,tiporeg:string, diagnostico:string): Promise<boolean> {
    try {
      const fecha = new Date();
      const fechaAtencion = fecha.toISOString().slice(0, 10); // 2026-03-17
      const tipoFormu = tiporeg.trim();
      let codDiagnostico = codRegistro.trim();

      if (tipoFormu !== 'tratamiento' && tipoFormu !== 'diagnostico') {
          console.log(`ℹ️ El tipo de formulario no es tratamiento ni diagnostico: ${tiporeg}`);
          return false;
      }

      if (codDiagnostico === '') {
          const query = `SELECT URG_DG_CodigDG FROM TAB_DiagnosticosFav  WHERE  URG_DG_Descripcio = : diagnostico `;
          const resultado = (await sequelize.query(query, { type: QueryTypes.SELECT, replacements: { diagnostico } })) as any[];
          if (resultado.length > 0) {
            console.log(resultado[0]);
            codDiagnostico = resultado[0].URG_DG_CodigDG;
          }
      }

      const query = `EXEC BD_ENTI_CORPORATIVA..INTEGRACION_CONVERGENTE_InsertarAtencionEventoUrgencia @NumeroDau = :numerFormu, @FechaAtencion = :fechaAtencion, @HoraAtencion = :horaD, @CodigoRegistro = :codDiagnostico, @TipoRegistro = :tiporeg`;
      await sequelize.query(query, {replacements: { numerFormu, fechaAtencion,horaD,codDiagnostico,tiporeg}});
      return true;
        
    } catch (error: any) {
      console.error('❌ Error al registrar la atención:', error);
      throw new Error(`Error al registrar la atención: ${error.message}`);
    }
  }

  /**
  --IF (@RPA_TipoIndicacion IN ('04'))-- SÓLO SI SE ACTUALIZA LA FECHA DE ATENCIÓN EN CASO DE HOSPITALIZACION.
  --BEGIN
      --EXEC [BD_ENTI_CORPORATIVA].[dbo].[INTEGRACION_CONVERGENTE_InsertarAtencionEventoUrgencia]
          --@NumeroDau = @RPA_FOR_NumerFormu	
          --,@FechaAtencion = @RPA_ForTiempo_d
  --END
 */

  public async registrarAtencionTipoCama(RPA_TipoIndicacion: string, RPA_FOR_NumerFormu: string): Promise<boolean> {
    
    try {
      const existeRegistro = await this.obtenerTiempos(RPA_TipoIndicacion, RPA_FOR_NumerFormu);
      const tipoFormu = RPA_TipoIndicacion.trim();
      const fecha = new Date();

      if (tipoFormu !== '04') {
          console.log(`ℹ️ El tipo de formulario no es 04: ${RPA_TipoIndicacion}`);
          return false;
      }
      if (existeRegistro) {
          console.log(`ℹ️ Ya existe un registro de tiempo para el DAU: ${RPA_FOR_NumerFormu} con el tipo de indicación: ${RPA_TipoIndicacion}`);
          return false;
      }

      const query = `EXEC BD_ENTI_CORPORATIVA..INTEGRACION_CONVERGENTE_InsertarAtencionEventoUrgencia @NumeroDau =:RPA_FOR_NumerFormu, @FechaAtencion =:fecha`;
      await sequelize.query(query, {replacements: { RPA_FOR_NumerFormu, fecha}});
      return true

    } catch (error: any) {
      console.error('❌ Error al registrar la atención:', error);
      throw new Error(`Error al registrar la atención: ${error.message}`);
    }
  }

    /**
 * Servicio para gestionar operaciones de Categorización
 * 
	IF (@RPA_ForTipoTiempo IN ('04','06') AND @RPA_FOR_TipoFormu='04')-- SÓLO SI SE ACTUALIZA LA FECHA DE ATENCIÓN EN CASO DE HOSPITALIZACION O PABELLÓN.
	BEGIN
		EXEC [BD_ENTI_CORPORATIVA].[dbo].[INTEGRACION_CONVERGENTE_InsertarAtencionEventoUrgencia]
			@NumeroDau = @RPA_FOR_NumerFormu	
			,@FechaAtencion = @RPA_ForTiempo_d
	END
 */

  public async registrarAtencionTipoDau(RPA_ForTipoTiempo: string, RPA_FOR_NumerFormu: string, RPA_FOR_TipoFormu: string): Promise<boolean> {
    
    try {
      const condicionUno = RPA_ForTipoTiempo.trim();
      const condicionDos = RPA_FOR_TipoFormu.trim();
      const fecha = new Date();
      if ((condicionUno == '04' || condicionUno == '06') && condicionDos == '04') {
          const query = `EXEC BD_ENTI_CORPORATIVA..INTEGRACION_CONVERGENTE_InsertarAtencionEventoUrgencia @NumeroDau = :RPA_FOR_NumerFormu, @FechaAtencion = :fecha`;
          await sequelize.query(query, {replacements: { RPA_FOR_NumerFormu, fecha}});
          return true
      }else{
         console.log(`ℹ️ No entro en ninguna coincidencia, donde ${condicionUno} debe ser 04 o 06, mientras ${condicionDos} debe ser 04 y el DAU enviado es: ${RPA_FOR_NumerFormu}`);
         return false;
      }
    } catch (error: any) {
      console.error('❌ Error al registrar la atención:', error);
      throw new Error(`Error al registrar la atención: ${error.message}`);
    }
  }

}
