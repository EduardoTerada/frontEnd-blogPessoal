import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.prod';
import { Tema } from '../model/Tema';

@Injectable({
  providedIn: 'root'
})
export class TemaService {

  constructor(
    private http: HttpClient
  ) { }

  // Ajustado para 'token' em minúsculo
  token = {
    headers: new HttpHeaders().set('Authorization', environment.Token)
  }

  // Método auxiliar para garantir que o token sempre venha atualizado do environment
  refreshToken() {
    this.token = {
      headers: new HttpHeaders().set('Authorization', environment.Token)
    }
  }

  getAllTema(): Observable<Tema[]> {
    this.refreshToken();
    return this.http.get<Tema[]>('http://localhost:8088/tema', this.token);
  }

  getByIdTema(id: number): Observable<Tema> {
    this.refreshToken();
    return this.http.get<Tema>(`http://localhost:8088/tema/${id}`, this.token);
  }

  postTema(tema: Tema): Observable<Tema> {
    this.refreshToken();
    return this.http.post<Tema>('http://localhost:8088/tema', tema, this.token);
  }

  putTema(tema: Tema): Observable<Tema> {
    this.refreshToken();
    return this.http.put<Tema>('http://localhost:8088/tema', tema, this.token);
  }

  deleteTema(id: number): Observable<Tema> {
    this.refreshToken();
    return this.http.delete<Tema>(`http://localhost:8088/tema/${id}`, this.token);
  }
}