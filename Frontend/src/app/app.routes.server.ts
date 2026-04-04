import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // 📊 El Dashboard debe ser DINÁMICO (Server o Client)
  // Usamos Server para que el renderizado ocurra en cada petición real
  {
    path: 'dashboard-convergente',
    renderMode: RenderMode.Server, 
  },

  // 🔹 Rutas de error pueden ser Prerender (son estáticas, no cambian)
  {
    path: 'errors/**',
    renderMode: RenderMode.Prerender,
  },

  // Por defecto, el resto que sea Client para evitar problemas de caché
  {
    path: '**',
    renderMode: RenderMode.Client,
  },
];