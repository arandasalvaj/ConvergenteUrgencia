import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-error-detail-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed inset-0 z-999 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md transition-all animate-in fade-in duration-300">
      <div class="bg-white w-full max-w-3xl rounded-3xl shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden border border-slate-100 animate-in zoom-in-95 duration-200">
        
        <div class="bg-slate-900 px-8 py-6 flex justify-between items-center border-b border-white/10">
          <div class="flex items-center gap-4">
            <div class="w-3 h-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
            <div>
              <h3 class="text-white font-black text-sm uppercase tracking-[0.2em]">Detalle Técnico de Excepción</h3>
              <p class="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Log ID: #{{ error.LOG_Id }}</p>
            </div>
          </div>
          <button (click)="onClose.emit()" class="text-slate-500 hover:text-white transition-colors text-4xl font-light leading-none active:scale-90">&times;</button>
        </div>

        <div class="p-8 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar text-left">
          
          <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div class="space-y-1">
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Fecha Evento</p>
              <p class="text-xs font-bold text-slate-700 italic">{{ error.LOG_Fecha_Error | date:'dd/MM/yyyy HH:mm:ss' }}</p>
            </div>
            <div class="space-y-1 text-center border-x border-slate-100">
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Reintentos</p>
              <p class="text-sm font-black text-orange-600">{{ error.LOG_Reintentos }}</p>
            </div>
            <div class="space-y-1 text-center">
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Estado Envío</p>
              <p class="text-xs font-black text-blue-600 uppercase">{{ error.LOG_Estado_Envio }}</p>
            </div>
          </div>

          <div class="group">
            <label class="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3 flex items-center gap-2">
              <span class="w-1.5 h-4 bg-red-600 rounded-full"></span> Error Nativo (VB.NET):
            </label>
            <pre class="p-4 bg-red-50/50 border-2 border-red-300 rounded-2xl font-mono text-[11px] text-red-900 leading-relaxed shadow-inner whitespace-pre-wrap select-all text-center italic">{{ error.LOG_Error_Mensaje }}</pre>
          </div>

          <div class="group">
            <label class="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3 flex items-center gap-2">
              <span class="w-1.5 h-4 bg-blue-600 rounded-full"></span> Endpoint:
            </label>
            <pre class="p-4 bg-slate-50 border-2 border-slate-200 rounded-2xl font-mono text-[11px] text-slate-600 leading-relaxed shadow-inner whitespace-pre-wrap text-center italic">{{ error.LOG_Endpoint }}</pre>
          </div>

          <div class="group">
            <label class="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3 flex items-center gap-2">
              <span class="w-1.5 h-4 bg-green-600 rounded-full"></span> Parámetros Enviados:
            </label>
            <pre class="p-4 bg-green-50/50 border-2 border-green-300 rounded-2xl font-mono text-[11px] text-green-900 leading-relaxed shadow-inner whitespace-pre-wrap text-center italic">{{ error.LOG_Parametros }}</pre>
          </div>
        </div>

        <div class="bg-slate-50 px-8 py-5 flex justify-end gap-3 border-t border-slate-200">
          <button (click)="onClose.emit()" class="px-6 py-2.5 text-slate-500 rounded-xl text-[10px] font-black hover:bg-slate-200 transition-all uppercase tracking-widest">
            Cerrar Ventana
          </button>
          <button (click)="copiarAlPortapapeles()" class="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-[10px] font-black hover:bg-black shadow-lg transition-all active:scale-95 uppercase tracking-widest flex items-center gap-2">
            📋 Copiar al Portapapeles
          </button>
        </div>
      </div>
    </div>
  `
})
export class ErrorDetailModalComponent {
  @Input() error: any;
  @Output() onClose = new EventEmitter<void>();

  copiarAlPortapapeles() {
    const texto = `ERROR HCC - ID: ${this.error.LOG_Id}\nMódulo: ${this.error.LOG_Modulo_Origen}\nFicha: ${this.error.LOG_Referencia_Ficha}\nMensaje: ${this.error.LOG_Error_Mensaje}`;
    navigator.clipboard.writeText(texto);
    alert('Detalle técnico copiado');
  }
}