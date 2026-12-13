import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sabor } from '../models/sabor.model';

@Injectable({
  providedIn: 'root',
})
export class SaboresService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'sabores.json';

  obtenerSabores(): Observable<Sabor[]> {
    return this.http.get<Sabor[]>(this.apiUrl);
  }
}
