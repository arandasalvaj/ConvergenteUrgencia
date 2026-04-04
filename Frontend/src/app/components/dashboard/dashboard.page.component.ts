// src/app/pages/dashboard/dashboard.component.ts
import { Component, OnInit, Inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { ConvergenteService } from '../../services/convergente.service';
import { ErrorDetailModalComponent } from './error-detail-modal.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule,ErrorDetailModalComponent],
  template: `
    <div class="min-h-screen bg-slate-50 p-4 font-sans text-slate-900">
      <div class="max-w-6xl mx-auto">
        
        <div class="flex justify-between items-end mb-6">
          <div>
            <h1 class="text-xl font-bold border-l-4 border-blue-600 pl-3 uppercase tracking-tight text-slate-700">Monitor Convergente HCC</h1>
            <p class="text-xs text-slate-500 mt-1 font-medium italic">Gestión de Interoperabilidad Hospitalaria</p>
          </div>
          <div class="text-right">
            <button (click)="cargarDatos()" class="text-xs bg-white border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-50 transition shadow-sm font-bold text-slate-600 active:scale-95">
              🔄 Refrescar Panel
            </button>
          </div>
        </div>

        <div class="flex gap-1 mb-0">
          <button (click)="tab = 'minsal'" 
            [class]="tab === 'minsal' ? 'bg-white border-x border-t border-slate-200 text-blue-600 shadow-[0_-2px_10px_rgba(0,0,0,0.02)]' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'" 
            class="px-6 py-3 text-xs font-black rounded-t-xl transition-all duration-200 relative z-10 uppercase tracking-widest">
            Estado MINSAL
          </button>
          <button (click)="tab = 'errors'" 
            [class]="tab === 'errors' ? 'bg-white border-x border-t border-slate-200 text-red-600 shadow-[0_-2px_10px_rgba(0,0,0,0.02)]' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'" 
            class="px-6 py-3 text-xs font-black rounded-t-xl transition-all duration-200 relative z-10 uppercase tracking-widest">
            Errores de Red ({{erroresRed.length}})
          </button>
        </div>

        <div class="bg-white border border-slate-200 rounded-b-2xl rounded-tr-2xl shadow-xl overflow-hidden relative z-0 min-h-400px">
          
          <div *ngIf="tab === 'minsal'" class="animate-in fade-in duration-500">
            <div class="overflow-x-auto">
              <table class="w-full text-xs text-left">
                <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-tighter">
                  <tr>
                    <th class="px-6 py-4">Ficha / Registro</th>
                    <th class="px-4 py-4 text-center border-l border-slate-100">Admisión</th>
                    <th class="px-4 py-4 text-center border-l border-slate-100">Categ.</th>
                    <th class="px-4 py-4 text-center border-l border-slate-100">Atención</th>
                    <th class="px-4 py-4 text-center border-l border-slate-100">Alta</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <tr *ngFor="let ev of eventos" class="hover:bg-blue-50/40 transition-colors">
                    <td class="px-6 py-4">
                      <div class="font-bold text-slate-800 text-sm italic">#{{ev.IdDAU}}</div>
                      <div class="text-[10px] text-slate-400 font-mono">{{ev.FechaRegistro | date:'dd/MM/yyyy HH:mm'}}</div>
                    </td>
                    <td class="px-4 py-4 text-center" *ngFor="let st of [ev.EnviarAdmision, ev.EnviarCategorizacion, ev.EnviarAtencion, ev.EnviarAlta]">
                      <span [ngClass]="{
                        'text-slate-300 bg-slate-50 border-slate-100': st === 0,
                        'text-amber-600 border-amber-200 bg-amber-50 shadow-sm': st === 1,
                        'text-emerald-600 border-emerald-200 bg-emerald-50 shadow-sm': st === 2
                      }" class="inline-block px-3 py-1.5 border rounded-lg font-black text-[9px] min-w-22.5 uppercase tracking-tighter">
                        {{ st === 0 ? 'SIN ENVÍO' : (st === 1 ? 'POR ENVIAR' : 'ENVIADO') }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-[11px]">
               <span class="text-slate-400 font-bold">Página Actual: {{page}}</span>
               <div class="flex items-center gap-2">
                  <button (click)="cambiarPagina(page-1)" [disabled]="page===1" class="px-4 py-1.5 bg-white border border-slate-200 rounded-md disabled:opacity-30 font-bold hover:border-blue-400 transition-all shadow-sm">Ant.</button>
                  <button (click)="cambiarPagina(page+1)" class="px-4 py-1.5 bg-white border border-slate-200 rounded-md font-bold hover:border-blue-400 transition-all shadow-sm">Sig.</button>
               </div>
            </div>
          </div>

          <div *ngIf="tab === 'errors'" class="animate-in fade-in duration-500">
            <div class="overflow-x-auto">
              <table class="w-full text-xs text-left">
                <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-tighter">
                  <tr>
                    <th class="px-6 py-4 border-b border-slate-100">Fecha/Hora</th>
                    <th class="px-4 py-4 border-b border-slate-100">Origen</th>
                    <th class="px-4 py-4 border-b border-slate-100 text-center font-mono text-xs">DAU</th>
                    <th class="px-6 py-4 border-b border-slate-100">Descripción del Error (Click para detalle)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-50">
                <tr *ngFor="let err of erroresRed" (click)="abrirDetalle(err)" class="hover:bg-blue-50/40 transition-colors cursor-pointer active:scale-[0.99] origin-center">
                    <td class="px-6 py-5 whitespace-nowrap border-l-4 border-transparent transition-all">
                      <div class="font-black text-slate-700">{{ err.LOG_Fecha_Error | date:'dd/MM HH:mm:ss' }}</div>
                    </td>
                    <td class="px-4 py-5">
                      <span class="block font-black text-slate-800 uppercase text-[11px] tracking-tighter">{{ err.LOG_Modulo_Origen }}</span>
                      <span class="text-[9px] text-slate-400 font-bold uppercase">{{ err.LOG_Origen }}</span>
                    </td>
                    <td class="px-4 py-5 text-center">
                      <span class="bg-slate-900 text-white px-3 py-1 rounded-md font-mono text-[10px] font-bold shadow-md">
                        {{ err.LOG_Referencia_Ficha }}
                      </span>
                    </td>
                    <td class="px-6 py-5 max-w-sm truncate text-red-600 font-mono italic font-medium relative">
                      {{ err.LOG_Error_Mensaje }}
                    </td>
                  </tr>
                  <tr *ngIf="erroresRed.length === 0">
                    <td colspan="4" class="p-32 text-center bg-white">
                       <span class="text-6xl block mb-4 grayscale">🛡️</span>
                       <p class="text-slate-400 font-black uppercase tracking-widest text-sm">Sin incidencias de red reportadas</p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>

    <app-error-detail-modal *ngIf="errorSeleccionado" [error]="errorSeleccionado" (onClose)="cerrarDetalle()"> </app-error-detail-modal>
  `
})
export class DashboardComponent implements OnInit {
  tab: 'errors' | 'minsal' = 'minsal';
  page = 1;
  erroresRed: any[] = [];
  eventos: any[] = [];
  errorSeleccionado: any = null;

  constructor(
    private srv: ConvergenteService,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
    // Refresco automático cada 1 minuto si estamos en el navegador
    if (isPlatformBrowser(this.platformId)) {
      setInterval(() => this.cargarDatos(), 60000);
    }
  }

cargarDatos() {
  // Cargar Errores de Red (esta no suele paginar, pero la mantenemos)
  this.srv.getErroresRed().subscribe({
    next: (data) => {
      this.erroresRed = data;
      this.cdr.detectChanges();
    },
    error: (err) => console.error('Error logs:', err)
  });

  // Cargar Estado Minsal - PASAMOS EL VALOR ACTUAL DE THIS.PAGE
  this.srv.getEstadoConvergente(this.page, 7).subscribe({
    next: (res) => {
      // Importante: Asegúrate de que el backend esté devolviendo 'registros'
      this.eventos = res.registros;
      
      // Sincronizamos la página con lo que diga el servidor por si acaso
      this.page = res.page; 
      
      this.cdr.detectChanges();
      
      // Scroll al inicio de la tabla para que el usuario vea el cambio
      if (isPlatformBrowser(this.platformId)) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    error: (err) => {
      console.error('Error Minsal:', err);
      // Si hay error, podrías retroceder la página para no quedar bloqueado
      if(this.page > 1) this.page--;
    }
  });
}

  abrirDetalle(err: any) {
    this.errorSeleccionado = err;
    this.cdr.detectChanges(); // Crucial para que aparezca el modal al hacer clic
  }

  cerrarDetalle() {
    this.errorSeleccionado = null;
    this.cdr.detectChanges();
  }

  cambiarPagina(n: number) {
    // 1. Validaciones de frontera estrictas
    if (n < 1) {
      this.page = 1;
      return;
    }
    
    // Opcional: Si tienes el total de páginas desde el backend
    // if (this.totalPages && n > this.totalPages) return;

    // 2. Actualizamos el estado primero
    this.page = n;

    // 3. Forzamos la carga de datos con el nuevo valor
    this.cargarDatos();
  }

}