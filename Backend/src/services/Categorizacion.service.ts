import { sequelize } from '../config/databaseConvergente';
import { QueryTypes } from 'sequelize';

/**
    EXEC [BD_ENTI_CORPORATIVA].[dbo].[INTEGRACION_CONVERGENTE_InsertarCategorizacionEventoUrgencia]
			@NumeroDau = @RPA_FOR_NumerFormu
			,@Categorizacion = @RPA_FDA_Categorizacion
			,@RutCategorizador = @RPA_FDA_CategorizadorIngreso
			,@FechaCategorizacion = @fecha
 */
export class CategorizacionService {
  public async registrarCategorizacion(NumeroDau: string, Categorizacion: string, RutCategorizador: string): Promise<boolean> {
    try {
      const fecha = new Date();
      const FechaCategorizacion = fecha.toISOString().slice(0, 10); // 2026-03-17
      const query = `EXEC BD_ENTI_CORPORATIVA..INTEGRACION_CONVERGENTE_InsertarCategorizacionEventoUrgencia @NumeroDau = :NumeroDau, @Categorizacion = :Categorizacion, @RutCategorizador = :RutCategorizador, @FechaCategorizacion = :FechaCategorizacion`;
      await sequelize.query(query, {replacements: { NumeroDau, Categorizacion, RutCategorizador,FechaCategorizacion }});
      return true;
    } catch (error: any) {
      console.error('❌ Error al registrar la categorización:', error);
      throw new Error(`Error al registrar la categorización: ${error.message}`);
    }
  }
}
