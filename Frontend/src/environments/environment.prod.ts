export const environment = {
  production: true,
  systemName: 'ESTADISTICO',
  apiBaseUrl: 'https://api-cre.hospitalcalama.cl/api',
  // API externa de login (solo para redirecciones, no para validación)
  // La validación ahora se hace a través del proxy inverso del backend
  loginApiUrl: 'https://login.hospitalcalama.cl',
  appVersion: '1.0.0',
  // pacienteSelectionTtlMs: 30 * 60 * 1000,
  // pacienteSelectionStorageKey: 'turnos.paciente.seleccion',
  // catalogoWarmup: true,
  // apiRequestTimeoutMs: 300_000, // 5 minutos para reportes pesados
  // registrarAccessGraceMs: 5 * 60 * 1000,
  skipAuth: false,
};
