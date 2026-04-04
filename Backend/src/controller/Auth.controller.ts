import { Request, Response, NextFunction } from 'express';
import axios from 'axios';
import https from 'https';

/**
 * URL base del servicio de login/autenticación externo
 * Configurable por variable de entorno API_LOGIN_URL
 * Por defecto: http://login.hospitalcalama.cl
 */
const API_LOGIN_BASE_URL = process.env.API_LOGIN_URL || 'http://login.hospitalcalama.cl';

/**
 * Agente HTTPS que ignora certificados autofirmados
 * Esto permite conectarse a servidores con SSL sin certificados válidos
 */
const httpsAgent = new https.Agent({
  rejectUnauthorized: false, // Ignora validación de certificados SSL
});

console.log(`🔐 Auth Proxy configurado para: ${API_LOGIN_BASE_URL}`);
console.log(`🔒 SSL verification: ${API_LOGIN_BASE_URL.startsWith('https') ? 'DISABLED (rejectUnauthorized: false)' : 'N/A (HTTP)'}`);

/**
 * Controlador para manejar el proxy inverso de autenticación
 * Evita problemas SSL en el frontend delegando las llamadas al backend
 */
export class AuthController {
  /**
   * POST /api/auth/hasaccess
   * Proxy para validar acceso de usuario al sistema
   */
  static async hasAccess(req: Request, res: Response, next: NextFunction): Promise<void> {
    console.log('\n🔐 [Auth Proxy] Iniciando validación de acceso...');
    console.log(`📝 [Auth Proxy] Body recibido:`, req.body);
    console.log(`🌐 [Auth Proxy] API_LOGIN_BASE_URL: ${API_LOGIN_BASE_URL}`);

    try {
      const { id, sistema } = req.body;

      if (!id || !sistema) {
        console.log('❌ [Auth Proxy] Parámetros faltantes');
        res.status(400).json({
          success: false,
          message: 'Parámetros requeridos: id, sistema',
        });
        return;
      }

      const targetUrl = `${API_LOGIN_BASE_URL}/api/usuario/hasaccess`;
      console.log(`🚀 [Auth Proxy] Enviando petición a: ${targetUrl}`);
      console.log(`📤 [Auth Proxy] Datos enviados:`, { id, sistema });

      // Realizar la petición al API de login
      const response = await axios.post(
        targetUrl,
        { id, sistema },
        {
          timeout: 10000, // 10 segundos timeout
          headers: {
            'Content-Type': 'application/json',
          },
          httpsAgent, // Usar agente HTTPS que ignora certificados autofirmados
        }
      );

      console.log(`✅ [Auth Proxy] Respuesta exitosa (status ${response.status})`);
      console.log(`📥 [Auth Proxy] Datos recibidos:`, response.data);

      // Devolver la respuesta del servicio de autenticación
      res.json(response.data);
    } catch (error) {
      console.error('❌ [Auth Proxy] Error capturado:');

      if (axios.isAxiosError(error)) {
        const status = error.response?.status || 500;
        const message = error.response?.data?.message || error.message;

        console.error(`   - Tipo: AxiosError`);
        console.error(`   - Status: ${status}`);
        console.error(`   - Message: ${message}`);
        console.error(`   - URL: ${error.config?.url}`);
        console.error(`   - Response data:`, error.response?.data);

        if (error.code) {
          console.error(`   - Error code: ${error.code}`);
        }

        res.status(status).json({
          success: false,
          message: `Error en autenticación: ${message}`,
        });
      } else {
        console.error('   - Tipo: Error genérico');
        console.error('   - Error:', error);
        next(error);
      }
    }
  }

  /**
   * POST /api/auth/validate-token (opcional)
   * Proxy para validar token si es necesario
   */
  static async validateToken(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { token } = req.body;

      if (!token) {
        res.status(400).json({
          success: false,
          message: 'Token requerido',
        });
        return;
      }

      const response = await axios.post(
        `${API_LOGIN_BASE_URL}/api/auth/validate-token`,
        { token },
        {
          timeout: 10000,
          headers: {
            'Content-Type': 'application/json',
          },
          httpsAgent, // Usar agente HTTPS que ignora certificados autofirmados
        }
      );

      res.json(response.data);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status || 500;
        const message = error.response?.data?.message || error.message;

        res.status(status).json({
          success: false,
          message: `Error validando token: ${message}`,
        });
      } else {
        next(error);
      }
    }
  }
}
