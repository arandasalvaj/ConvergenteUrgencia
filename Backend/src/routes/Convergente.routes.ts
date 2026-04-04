import { Router } from 'express';
import { AbandonoController } from '../controller/Abandono.controller';
import { AdmisionController } from '../controller/Admision.controller';
import { AltaController } from '../controller/Alta.controller';
import { AtencionController } from '../controller/Atencion.controller';
import { CategorizacionController } from '../controller/Categorizacion.controller';

const router = Router();
const Abandono = new AbandonoController();
const Admision = new AdmisionController();
const Alta = new AltaController();
const Atencion = new AtencionController();
const Categorizacion = new CategorizacionController();

router.get('/registrar-convergente-abandono', Abandono.registrarConvergenteAbandono);
router.get('/registrar-convergente-admision', Admision.registrarConvergenteAdmision);
router.get('/registrar-convergente-alta', Alta.registrarConvergenteAlta);
router.get('/registrar-convergente-categorizacion', Categorizacion.registrarConvergenteCategorizacion);
router.get('/registrar-convergente-atencion-PatchIndicacion', Atencion.registrarConvergenteAtencionPatchIndicacion);
router.get('/registrar-convergente-atencion-AnamnesisNet', Atencion.registrarConvergenteAtencionAnamnesisNet);
router.get('/registrar-convergente-atencion-GrabarRegistro', Atencion.registrarConvergenteAtencionGrabarRegistro);
router.get('/registrar-convergente-atencion-TipoCama', Atencion.registrarConvergenteAtencionTipoCama);
router.get('/registrar-convergente-atencion-TipoDau', Atencion.registrarConvergenteAtencionTipoDau);



export default router;
