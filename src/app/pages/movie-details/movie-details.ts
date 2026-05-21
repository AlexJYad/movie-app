import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { Tmdb } from '../../services/tmdb';
import { switchMap, filter } from 'rxjs';
import { toObservable } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-movie-details',
  imports: [],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css',
})
export class MovieDetails {
  private router = inject(Router);

  private tmdb = inject(Tmdb);
  ImageUrl = 'https://image.tmdb.org/t/p/w500';

  movieId = input<string>();

  movie = toSignal(
    toObservable(this.movieId).pipe(
      filter((id) => !!id),
      switchMap((id) => this.tmdb.getMovieById(id!)),
    ),
  );

  // Программная навигация: переходим на /movies
  goBack(): void {
    this.router.navigate(['/movies']);
  }
}
