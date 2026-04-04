import { sequelize } from '../config/databaseConvergente';
import { QueryTypes } from 'sequelize';

export class AltaService {
  public async existeFormulario(numeroFormu: string, tipoFormu: string): Promise<boolean> {
    const query = `SELECT 1 FROM RPA_Formulario WHERE RPA_FOR_NumerFormu = :numeroFormu AND RPA_FOR_TipoFormu = :tipoFormu`;
    const resultado = await sequelize.query(query, {type: QueryTypes.SELECT, replacements: { numeroFormu, tipoFormu } }) as any[];
    return resultado.length > 0;
  }

  public async existeHojaDiagnostico(codigoDiagn: string, numeroFormu: string): Promise<boolean> {
    const query = `SELECT 1 FROM PAC_HojaDiag WHERE PAC_HOJ_TipoFormu = '04'AND PAC_HOJ_TipoDiagn = '02' AND PAC_HOJ_NumerFormu = :numeroFormu AND PAC_HOJ_CodigDiagnC10 = :codigoDiagn`;
    const resultado = await sequelize.query(query, { type: QueryTypes.SELECT,replacements: { numeroFormu, codigoDiagn }}) as any[];
    return resultado.length > 0 ? true : false;
  }

  public async ejecutarConvergenteAlta(codigoDiagn: string, numeroFormu: string ): Promise<void> {
    const query = `EXEC dbo.INTEGRACION_CONVERGENTE_InsertarAltaEventoUrgencia @NumeroDau = :numeroFormu, @CodigoDiagnosticoAlta = :codigoDiagn`;
    await sequelize.query(query, {replacements: { numeroFormu, codigoDiagn }});
  }

  public async registrarAtencionIngresarCieDiez( PAC_HOJ_CodigDiagn: string, RPA_FOR_NumerFormu: string,RPA_FOR_TipoFormu: string): Promise<boolean> {
    try {
      const codigoDiagn = PAC_HOJ_CodigDiagn.trim();
      const numeroFormu = RPA_FOR_NumerFormu.trim();
      const tipoFormu = RPA_FOR_TipoFormu.trim();

      if (tipoFormu !== '04') {
        console.log(`ℹ️ Tipo formulario distinto de 04: ${tipoFormu}`);
        return false;
      }

      const formularioExiste = await this.existeFormulario(numeroFormu, tipoFormu);
      
      if (!formularioExiste) {
        console.log(`ℹ️ No existe RPA_Formulario para DAU ${numeroFormu} tipo ${tipoFormu}`);
        return false;
      }

      const existeRegistro = await this.existeHojaDiagnostico(codigoDiagn, numeroFormu);

      if (existeRegistro) {
        await this.ejecutarConvergenteAlta(codigoDiagn, numeroFormu);
        console.log(`✅ Se ejecutó convergente para DAU ${numeroFormu}, diagnóstico ${codigoDiagn}`);
        return true;
      }

      console.log(`ℹ️ No corresponde ejecutar convergente para DAU ${numeroFormu}`);
      return false;
    } catch (error: any) {
      console.error('❌ Error al registrar atención CIE10:', error);
      throw new Error(`Error al registrar atención CIE10: ${error.message}`);
    }
  }
}