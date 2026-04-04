import { Request, Response } from 'express';
import { sequelize } from '../config/databaseConvergente';
import { QueryTypes } from 'sequelize';

export class DashboardController {
  
  // 1. Obtener logs de errores de red (VB.NET)
// En Dashboard.controller.ts
// En Dashboard.controller.ts
public getErroresRed = async (_req: Request, res: Response) => {
  try {
  const data = await sequelize.query(
        `SELECT  [LOG_Id]
      ,[LOG_Fecha_Error]
      ,[LOG_Endpoint]
      ,[LOG_Parametros]
      ,[LOG_Error_Mensaje]
      ,[LOG_Origen]
      ,[LOG_Estado_Envio]
      ,[LOG_Reintentos]
      ,[LOG_Referencia_Ficha]
  FROM [BD_ENTI_CORPORATIVA].[dbo].[LOG_CONVERGENTE_ERRORES]
        ORDER BY LOG_Fecha_Error DESC`,
        { type: QueryTypes.SELECT }
      );
    
    // 🔥 ESTO ES LO QUE NECESITO QUE VEAS EN LA TERMINAL:
    //console.log("=== DEBUG ERRORES ===");
    //console.log("Cantidad de registros encontrados:", data.length);
    if (data.length > 0) {
       //console.log("Primer registro (Nombres de columnas):", Object.keys(data[0]));
    }
    
    res.json(data);
  } catch (error: any) {
    console.error("❌ ERROR EN SQL:", error.message);
    res.status(500).json({ message: error.message });
  }
};

    // 2. Obtener eventos y su estado de envío al MINSAL
public getEstadoConvergente = async (req: Request, res: Response) => {
  try {
    // 1. Limpieza estricta de parámetros
    let page = parseInt(req.query.page as string);
    let limit = parseInt(req.query.limit as string);

    // Evitamos que la página sea menor a 1
    if (isNaN(page) || page < 1) page = 1;
    if (isNaN(limit) || limit < 1) limit = 10;

    const offset = (page - 1) * limit;

    // 2. Query con ordenamiento consistente (Importante para OFFSET)
    const query = `
      SELECT 
        E.IdDAU, E.Run, E.Dv, E.CreatedAt as FechaRegistro,
        A.EnviarAdmision, A.EnviarCategorizacion, A.EnviarAtencion, A.EnviarAlta, A.EnviarAbandono,
        A.CreatedAt as FechaAccion
      FROM INTEGRACION_CONVERGENTE_EventosUrgencia E
      LEFT JOIN INTEGRACION_CONVERGENTE_AccionesEventosUrgencia A ON E.Id = A.IdEventoUrgencia
      ORDER BY E.CreatedAt DESC -- Ordenar por fecha asegura que el offset no se mueva
      OFFSET ${offset} ROWS FETCH NEXT ${limit} ROWS ONLY`;

    const countQuery = `SELECT COUNT(*) as total FROM INTEGRACION_CONVERGENTE_EventosUrgencia`;

    const [data, countResults]: any = await Promise.all([
      sequelize.query(query, { type: QueryTypes.SELECT }),
      sequelize.query(countQuery, { type: QueryTypes.SELECT })
    ]);

    const total = countResults[0]?.total || 0;

    res.json({
      registros: data,
      total: total,
      page: page, // Devolvemos la página procesada
      pages: Math.ceil(total / limit)
    });
  } catch (error: any) {
    console.error("Error en paginación HCC:", error.message);
    res.status(500).json({ message: error.message });
  }
};
}