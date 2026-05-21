import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { MovieDetails } from './pages/movie-details/movie-details';
import { MovieList } from './pages/movie-list/movie-list';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', redirectTo: '', pathMatch: 'full' },
  { path: 'movies', component: MovieList },
  { path: 'movies/:movieId', component: MovieDetails },
  { path: '**', component: NotFound },
];
