import { sequelize } from '../config/databaseConvergente';
import { QueryTypes } from 'sequelize';

export class AbandonoService {
  
  public async buscarFormulario(TAB_TipoFormuCodigo: string, RPA_FOR_NumerFormu: string): Promise<boolean> {
    
    try {
        const query = `SELECT 1 FROM [BD_ENTI_CORPORATIVA]..[RPA_Formulario]  WHERE RPA_FOR_NumerFormu = :RPA_FOR_NumerFormu and  RPA_FOR_TipoFormu = :TAB_TipoFormuCodigo`;
        const resultado = (await sequelize.query(query, { type: QueryTypes.SELECT, replacements: { RPA_FOR_NumerFormu, TAB_TipoFormuCodigo } })) as any[];
        if (resultado.length > 0) {
            return true
        }
        console.log(`ℹ️ No se encontró el formulario: ${RPA_FOR_NumerFormu}`);
        return false;
    } catch (error: any) {
      console.error('❌ Error al buscar el formulario:', error);
      throw new Error(`Error al buscar el formulario: ${error.message}`);
    }
  }

/**
    IF (@TAB_TipoFormuCodigo = '04')
    BEGIN
        EXEC [BD_ENTI_CORPORATIVA].[dbo].[INTEGRACION_CONVERGENTE_InsertarAbandonoEventoUrgencia]
            @NumeroDau = @RPA_FOR_NumerFormu	
    END
*/

  public async registrarAbandonoIngresarAbandonoUE(TAB_TipoFormuCodigo: string, RPA_FOR_NumerFormu: string): Promise<boolean> {
    
    try {
      const tipoFormu = TAB_TipoFormuCodigo.trim();
        const existeFormulario  = await this.buscarFormulario(TAB_TipoFormuCodigo, RPA_FOR_NumerFormu);

        if (tipoFormu !== '04') {
            console.log(`ℹ️ El tipo de formulario no es 04: ${TAB_TipoFormuCodigo}`);
            return false;
        }

        if (!existeFormulario) {
            console.log(`ℹ️ No existe el formulario para el DAU: ${RPA_FOR_NumerFormu}`);
            return false;
        }

        const query = `EXEC BD_ENTI_CORPORATIVA..INTEGRACION_CONVERGENTE_InsertarAbandonoEventoUrgencia @NumeroDau = :RPA_FOR_NumerFormu`;
        await sequelize.query(query, {replacements: { RPA_FOR_NumerFormu }});

        return true;
    } catch (error: any) {
      console.error('❌ Error al registrar la atención:', error);
      throw new Error(`Error al registrar la atención: ${error.message}`);
    }
  }

}
