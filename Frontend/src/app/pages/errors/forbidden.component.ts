import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forbidden',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="error-container">
      <div class="error-content">
        <h1>403</h1>
        <h2>Acceso Denegado</h2>
        <p>No tienes los permisos necesarios para acceder a esta página.</p>
        <p class="hint">Contacta al administrador si crees que deberías tener acceso.</p>
        <button (click)="goBack()" class="btn-back">Volver</button>
      </div>
    </div>
  `,
  styles: [
    `
      .error-container {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      }
      .error-content {
        text-align: center;
        color: white;
        padding: 2rem;
      }
      h1 {
        font-size: 6rem;
        margin: 0;
        font-weight: bold;
      }
      h2 {
        font-size: 2rem;
        margin: 1rem 0;
      }
      p {
        font-size: 1.1rem;
        margin-bottom: 0.5rem;
        opacity: 0.9;
      }
      .hint {
        font-size: 0.9rem;
        opacity: 0.7;
        margin-bottom: 2rem;
      }
      .btn-back {
        background: white;
        color: #f5576c;
        border: none;
        padding: 1rem 2rem;
        font-size: 1.1rem;
        border-radius: 8px;
        cursor: pointer;
        font-weight: 600;
        transition:
          transform 0.2s,
          box-shadow 0.2s;
      }
      .btn-back:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      }
    `,
  ],
})
export class ForbiddenComponent {
  constructor(private router: Router) {}

  goBack(): void {
    window.history.back();
  }
}
