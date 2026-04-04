import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment'; // Ajusta la ruta según tu carpeta

@Injectable({ providedIn: 'root' })
export class ConvergenteService {
  // Usamos la base URL del environment y añadimos el endpoint del dashboard
  private readonly API_URL = `${environment.apiBaseUrl}/dashboard`;

  constructor(private http: HttpClient) {}

  getErroresRed(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/errores-red`);
  }

  getEstadoConvergente(page: number, limit: number): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/estado-minsal?page=${page}&limit=${limit}`);
  }
}