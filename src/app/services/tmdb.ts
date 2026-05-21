import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Tmdb {
  private ACCESS_TOKEN = environment.tmdbApiKey;
  private BASE_URL = environment.tmdbBaseUrl;

  constructor(private http: HttpClient) {}

  getPopularMovies(): Observable<any> {
    const is = this.http.get(`${this.BASE_URL}/movie/popular`, {
      headers: {
        Authorization: `Bearer ${this.ACCESS_TOKEN}`,
      },
    });
    console.log(is);
    return is;
  }

  getMovieById(id: string): Observable<any> {
    const is = this.http.get(`${this.BASE_URL}/movie/${id}`, {
      headers: { Authorization: `Bearer ${this.ACCESS_TOKEN}` },
    });

    console.log(is);
    return is;
  }
}
