import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
// import { MoviesService } from '../../../../archive/movies-service/movies-service';
import { Movie } from '../../interfaces/movie';
import { inject } from '@angular/core';
import { Tmdb } from '../../services/tmdb';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
  selector: 'app-movie-list',
  imports: [RouterLink],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList {
  //   private moviesService = new MoviesService();

  private tmdb = inject(Tmdb);
  //   ImageUrl = 'https://image.tmdb.org/t/p/w500';
  //   movies: Movie[] = this.moviesService.getMovies();

  movies = toSignal<Movie[]>(
    this.tmdb.getPopularMovies().pipe(
      map((data) =>
        data.results.map((e: any) => ({
          ...e,
          poster_path: 'https://image.tmdb.org/t/p/w500'.concat(e.poster_path),
        })),
      ),
    ),
  );

  //   ngOnInit() {
  //     this.tmdb.getPopularMovies().subscribe({
  //       next: (data) => {
  //         this.movies = data.results;
  //         console.log(this.movies);
  //       },
  //       error: (err) => console.error(err),
  //     });
  //   }
}
