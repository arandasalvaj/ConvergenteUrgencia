import { Routes } from '@angular/router';

export const routes: Routes = [
  // 📊 Dashboard de Integración Convergente
  {
    path: 'dashboard-convergente',
    loadComponent: () =>
      import('./components/dashboard/dashboard.page.component').then((m) => m.DashboardComponent),
  },

  {
    path: 'errors/forbidden',
    loadComponent: () =>
      import('./pages/errors/forbidden.component').then((m) => m.ForbiddenComponent),
  },

  // Ruta por defecto (opcional)
  {
    path: '',
    redirectTo: 'dashboard-convergente',
    pathMatch: 'full'
  },

  // Comodín para 404 (opcional)
  {
    path: '**',
    redirectTo: 'dashboard-convergente'
  }
];