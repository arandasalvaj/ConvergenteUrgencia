import { Request, Response } from 'express';
import { CategorizacionService } from '../services/Categorizacion.service';

export class CategorizacionController {
  private CategorizacionService: CategorizacionService;

  constructor() {
    this.CategorizacionService = new CategorizacionService();
  }

public registrarConvergenteCategorizacion = async (req: Request, res: Response): Promise<void> => {
  try {
    const { NumeroDau, Categorizacion, RutCategorizador } = req.query;

    if (typeof NumeroDau !== 'string' || typeof Categorizacion !== 'string' || typeof RutCategorizador !== 'string' ) {
      res.status(400).json({ success: false, message: 'Parámetros inválidos' });
      return;
    }
    
    res.status(202).json({
      success: true,
      message: 'Solicitud recibida'
    });

    setImmediate(async () => {
      try {
        await this.CategorizacionService.registrarCategorizacion(NumeroDau, Categorizacion, RutCategorizador);
      } catch (error) {
        console.error('Error en ejecución en segundo plano:', error);
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

}
