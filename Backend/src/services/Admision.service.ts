import { sequelize } from '../config/databaseConvergente';
import { QueryTypes } from 'sequelize';

/**
 * Servicio para gestionar operaciones de Categorización
 * 
	IF( @TAB_TipoFormuCodigo = '04')-- SÃ“LO DAUs
	BEGIN
    EXEC [BD_ENTI_CORPORATIVA].[dbo].[INTEGRACION_CONVERGENTE_InsertarAdmisionEventoUrgencia]
		@NumeroDau = @RPA_FOR_NumerFormu
		,@CodigoConvenio = @CON_CON_Codigo
		,@CodigoFormaPago = @TAB_FormaPagoCodigo
		,@TipoBeneficioFonasa = @TAB_TipoBenefCodigo
 */
export class AdmisionService {
  
  public async registrarAdmisionGrabaFormNet(RPA_FOR_NumerFormu: string, CON_CON_Codigo: string|null, TAB_FormaPagoCodigo: string, TAB_TipoBenefCodigo: string, TAB_TipoFormuCodigo: string): Promise<boolean> {
    try {
      const tipoFormu = TAB_TipoFormuCodigo.trim();
      if (tipoFormu !== '04') {
          console.log(`ℹ️ El tipo de formulario no es 04: ${TAB_TipoFormuCodigo}`);
          return false;
      }
      const query = `EXEC BD_ENTI_CORPORATIVA..INTEGRACION_CONVERGENTE_InsertarAdmisionEventoUrgencia @NumeroDau = :RPA_FOR_NumerFormu, @CodigoConvenio = :CON_CON_Codigo, @CodigoFormaPago = :TAB_FormaPagoCodigo, @TipoBeneficioFonasa = :TAB_TipoBenefCodigo`;
      await sequelize.query(query, {replacements: { RPA_FOR_NumerFormu, CON_CON_Codigo, TAB_FormaPagoCodigo, TAB_TipoBenefCodigo}});
      return true;
    } catch (error: any) {
      console.error('❌ Error al registrar la admisión:', error);
      throw new Error(`Error al registrar la admisión: ${error.message}`);
    }
  }
  
}
