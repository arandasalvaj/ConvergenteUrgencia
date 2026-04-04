import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import { errorHandler } from './middlewares/error.middleware';
import { corsOptions } from './config/cors.config';
import convergenteRoutes from './routes/Convergente.routes';
import dashboardRoutes from './routes/Dashboard.routes';

const app = express();

/* ─ CORS ─ */
app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

/* ─ Middleware globales ─ */
app.use(express.json());
app.use(morgan('dev'));

// Middleware de timeout para peticiones (60 segundos para uploads grandes)
app.use((req, res, next) => {
  res.setTimeout(60000, () => {
    console.error(`⏱️  [TIMEOUT] Petición ${req.method} ${req.url} superó el timeout`);
    res.status(408).json({ message: 'Request timeout' });
  });
  next();
});

/* ─ Ruta raíz ─ */
app.get('/', (_req, res) => {
  res.send('✅ Sistema de Tickets - API funcionando');
});

/* ─ Rutas de la API ─ */
app.use('/api/convergente', convergenteRoutes);
/* ─ Rutas de la API ─ */
app.use('/api/dashboard', dashboardRoutes);
/* ─ Manejo centralizado de errores ─ */
app.use(errorHandler);

export default app;
