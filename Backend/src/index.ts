import 'dotenv/config';
import app from './app';
import { initDatabaseConvergente } from './config/databaseConvergente';
import { LogLimpiezaService } from './services/LogLimpieza.service';
const PORT = Number(process.env.PORT) || 3002;

(async () => {
  try {
    // Sincronizar base de datos
    await initDatabaseConvergente('connect'); // Cambia este parámetro según necesites
// 🚀 Arrancamos el proceso de reintentos en segundo plano
    LogLimpiezaService.iniciarWorker();
    
    app.listen(PORT, () => {
      console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
      console.log(`⚡ Modo: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('❌ Error de inicio:', error);
    process.exit(1);
  }
})();

// Manejo de errores globales
process.on('unhandledRejection', err => {
  console.error('Unhandled Rejection:', err);
});

process.on('uncaughtException', err => {
  console.error('Uncaught Exception:', err);
});
