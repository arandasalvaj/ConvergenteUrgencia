import { Request, Response } from 'express';
import { AtencionService } from '../services/Atencion.service';

export class AtencionController {
  private AtencionService: AtencionService;

  constructor() {
    this.AtencionService = new AtencionService();
  }

public registrarConvergenteAtencionPatchIndicacion = async (req: Request, res: Response): Promise<void> => {
  try {
    const { numForm } = req.query;
    if (typeof numForm !== 'string') {
      res.status(400).json({ success: false, message: 'Parámetros inválidos' });
      return;
    }
    res.status(202).json({
      success: true,
      message: 'Solicitud recibida'
    });

    setImmediate(async () => {
      try {
        await this.AtencionService.registrarAtencionPatchIndicacion(
        numForm
        );
      } catch (error) {
        console.error('Error en ejecución en segundo plano:', error);
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

public registrarConvergenteAtencionAnamnesisNet = async (req: Request, res: Response): Promise<void> => {
  try {
    const { TAB_TipoFormuCodigo, NumeroDau } = req.query;
    if (typeof TAB_TipoFormuCodigo !== 'string' || typeof NumeroDau !== 'string') {
      res.status(400).json({ success: false, message: 'Parámetros inválidos' });
      return;
    }
    res.status(202).json({
      success: true,
      message: 'Solicitud recibida'
    });

    setImmediate(async () => {
      try {
        await this.AtencionService.registrarAtencionAnamnesisNet(
        TAB_TipoFormuCodigo,NumeroDau
        );
      } catch (error) {
        console.error('Error en ejecución en segundo plano:', error);
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

public registrarConvergenteAtencionGrabarRegistro = async (req: Request, res: Response): Promise<void> => {
  try {
    const { numerFormu, horaD, codRegistro,tiporeg,diagnostico } = req.query;
    if (typeof numerFormu !== 'string'||typeof horaD !== 'string'||typeof codRegistro !== 'string'||typeof tiporeg !== 'string'||typeof diagnostico !== 'string') {
      res.status(400).json({ success: false, message: 'Parámetros inválidos' });
      return;
    }
    res.status(202).json({
      success: true,
      message: 'Solicitud recibida'
    });

    setImmediate(async () => {
      try {
        await this.AtencionService.registrarAtencionGrabarRegistro(
        numerFormu, horaD, codRegistro,tiporeg,diagnostico
        );
      } catch (error) {
        console.error('Error en ejecución en segundo plano:', error);
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

public registrarConvergenteAtencionTipoCama = async (req: Request, res: Response): Promise<void> => {
  try {
    const { RPA_TipoIndicacion, RPA_FOR_NumerFormu } = req.query;
    if (typeof RPA_TipoIndicacion !== 'string'||typeof RPA_FOR_NumerFormu !== 'string') {
      res.status(400).json({ success: false, message: 'Parámetros inválidos' });
      return;
    }
    res.status(202).json({
      success: true,
      message: 'Solicitud recibida'
    });

    setImmediate(async () => {
      try {
        await this.AtencionService.registrarAtencionTipoCama(
        RPA_TipoIndicacion, RPA_FOR_NumerFormu
        );
      } catch (error) {
        console.error('Error en ejecución en segundo plano:', error);
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

public registrarConvergenteAtencionTipoDau = async (req: Request, res: Response): Promise<void> => {
  try {
    const { RPA_ForTipoTiempo, RPA_FOR_NumerFormu, RPA_FOR_TipoFormu } = req.query;
    if (typeof RPA_ForTipoTiempo !== 'string'||typeof RPA_FOR_NumerFormu !== 'string'||typeof RPA_FOR_TipoFormu !== 'string') {
      res.status(400).json({ success: false, message: 'Parámetros inválidos' });
      return;
    }
    res.status(202).json({
      success: true,
      message: 'Solicitud recibida'
    });

    setImmediate(async () => {
      try {
        await this.AtencionService.registrarAtencionTipoDau(
        RPA_ForTipoTiempo, RPA_FOR_NumerFormu, RPA_FOR_TipoFormu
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
