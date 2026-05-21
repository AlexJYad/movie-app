import { Component, Injectable } from '@angular/core';
import { Movie } from '../../src/app/interfaces/movie';

@Component({
  selector: 'app-movies-service',
  imports: [],
  templateUrl: './movies-service.html',
  styleUrl: './movies-service.css',
})
@Injectable({
  providedIn: 'root', // ← вот эта строка обязательна!
})
export class MoviesService {
  private movies: Movie[] = [
    { id: '1', title: 'Inception', director: 'Nolan', genre: 'Sci-Fi' },
    { id: '2', title: 'The Matrix', director: 'Wachowski', genre: 'Action' },
    { id: '3', title: 'Interstellar', director: 'Nolan', genre: 'Sci-Fi' },
    { id: '4', title: 'The Dark Knight', director: 'Nolan', genre: 'Action' },
    { id: '5', title: 'Pulp Fiction', director: 'Tarantino', genre: 'Crime' },
    { id: '6', title: 'Fight Club', director: 'Fincher', genre: 'Drama' },
    { id: '7', title: 'Forrest Gump', director: 'Zemeckis', genre: 'Drama' },
    { id: '8', title: 'The Shawshank Redemption', director: 'Darabont', genre: 'Drama' },

    { id: '9', title: 'Gladiator', director: 'Scott', genre: 'Action' },
    { id: '10', title: 'The Godfather', director: 'Coppola', genre: 'Crime' },
    { id: '11', title: 'The Godfather Part II', director: 'Coppola', genre: 'Crime' },

    { id: '12', title: 'Avatar', director: 'Cameron', genre: 'Sci-Fi' },
    { id: '13', title: 'Titanic', director: 'Cameron', genre: 'Romance' },
    { id: '14', title: 'The Wolf of Wall Street', director: 'Scorsese', genre: 'Biography' },

    { id: '15', title: 'Mad Max: Fury Road', director: 'Miller', genre: 'Action' },
    { id: '16', title: 'Blade Runner 2049', director: 'Villeneuve', genre: 'Sci-Fi' },
    { id: '17', title: 'Dune', director: 'Villeneuve', genre: 'Sci-Fi' },

    { id: '18', title: 'Parasite', director: 'Bong Joon-ho', genre: 'Thriller' },
    { id: '19', title: 'Joker', director: 'Phillips', genre: 'Drama' },
    { id: '20', title: 'La La Land', director: 'Chazelle', genre: 'Musical' },
  ];

  getMovies(): Movie[] {
    return this.movies;
  }

  getMovieById(id: string): Movie | undefined {
    return this.movies.find((m) => m.id === id);
  }
}
