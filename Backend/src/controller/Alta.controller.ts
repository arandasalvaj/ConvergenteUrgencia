import { Request, Response } from 'express';
import { AltaService } from '../services/Alta.service';

export class AltaController {
  private AltaService: AltaService;

  constructor() {
    this.AltaService = new AltaService();
  }

public registrarConvergenteAlta = async (req: Request, res: Response): Promise<void> => {
  try {
    const { PAC_HOJ_CodigDiagn, RPA_FOR_NumerFormu, RPA_FOR_TipoFormu } = req.query;

    if (typeof PAC_HOJ_CodigDiagn !== 'string' || typeof RPA_FOR_NumerFormu !== 'string' || typeof RPA_FOR_TipoFormu !== 'string') {
      res.status(400).json({ success: false, message: 'Parámetros inválidos' });
      return;
    }
    
    res.status(202).json({success: true,message: 'Solicitud recibida'});

    setImmediate(async () => {
      try {
        await this.AltaService.registrarAtencionIngresarCieDiez(PAC_HOJ_CodigDiagn, RPA_FOR_NumerFormu, RPA_FOR_TipoFormu);
      } catch (error) {
        console.error('Error en ejecución en segundo plano:', error);
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

}
