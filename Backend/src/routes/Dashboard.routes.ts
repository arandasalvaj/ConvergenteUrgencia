import { Router } from 'express';
import { DashboardController } from '../controller/Dashboard.controller';

const router = Router();
const dashboardCtrl = new DashboardController();

// 📈 Endpoints para el Monitor de Integración
// Estas rutas colgarán de /api/dashboard/...
router.get('/errores-red', dashboardCtrl.getErroresRed);
router.get('/estado-minsal', dashboardCtrl.getEstadoConvergente);

export default router;