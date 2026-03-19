import { Request, Response } from 'express';
import { AdmisionService } from '../services/Admision.service';

export class AdmisionController {
  private AdmisionService: AdmisionService;

  constructor() {
    this.AdmisionService = new AdmisionService();
  }

public registrarConvergenteAdmision = async (req: Request, res: Response): Promise<void> => {
  try {
    const { RPA_FOR_NumerFormu, CON_CON_Codigo, TAB_FormaPagoCodigo, TAB_TipoBenefCodigo,TAB_TipoFormuCodigo } = req.query;

    if (typeof RPA_FOR_NumerFormu !== 'string' || typeof CON_CON_Codigo !== 'string' || typeof TAB_FormaPagoCodigo !== 'string' || typeof TAB_TipoBenefCodigo !== 'string' || typeof TAB_TipoFormuCodigo !== 'string') {
      res.status(400).json({ success: false, message: 'Parámetros inválidos' });
      return;
    }

    res.status(202).json({
      success: true,
      message: 'Solicitud recibida'
    });

    setImmediate(async () => {
      try {
        await this.AdmisionService.registrarAdmisionGrabaFormNet(
          RPA_FOR_NumerFormu,
          CON_CON_Codigo,
          TAB_FormaPagoCodigo,
          TAB_TipoBenefCodigo,
          TAB_TipoFormuCodigo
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
