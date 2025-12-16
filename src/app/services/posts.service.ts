import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { catchError, map, Observable, of, throwError } from 'rxjs';
import { Post } from '../interfaces/posts.interfaces';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  // private readonly API_URL = environment.apiUrl; // para dev proxy por CORS
  private readonly API_URL = '/.netlify/functions/posts-proxy'; // para subir a prd en netlify
  private http = inject(HttpClient);


   consultarPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.API_URL}/posts`)
      .pipe(
        map(response => {
          if (response.length === 0) return [];
          return response;
        }),
        catchError(error => {
          const errorMessage = `Error al consultar Posts: Mensaje de error: ${error.error} `;
          return throwError(() => new Error(errorMessage));
        }),
      );
  }
}


