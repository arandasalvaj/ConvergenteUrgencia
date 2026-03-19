import { Request, Response } from 'express';
import { AbandonoService } from '../services/Abandono.service';

export class AbandonoController {
  private AbandonoService: AbandonoService;

  constructor() {
    this.AbandonoService = new AbandonoService();
  }

public registrarConvergenteAbandono = async (req: Request, res: Response): Promise<void> => {
  try {
    const { TAB_TipoFormuCodigo, RPA_FOR_NumerFormu } = req.query;

    if (typeof TAB_TipoFormuCodigo !== 'string' || typeof RPA_FOR_NumerFormu !== 'string') {
      res.status(400).json({ success: false, message: 'Parámetros inválidos' });
      return;
    }

    res.status(202).json({
      success: true,
      message: 'Solicitud recibida'
    });

    setImmediate(async () => {
      try {
        await this.AbandonoService.registrarAbandonoIngresarAbandonoUE(
          TAB_TipoFormuCodigo,
          RPA_FOR_NumerFormu
        );
      } catch (error) {
        console.error('Error en ejecución en segundo plano:', error);
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

}
