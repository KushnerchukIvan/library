import { effect, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { Author, } from '../interfaces/author';
import { Book } from '../interfaces/book';
import { Genre } from '../interfaces/genre';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class LibraryService {
  private authors = signal<Author[]>([]);
  private genres = signal<Genre[]>([
    { id: crypto.randomUUID(), name: 'Novel' },
    { id: crypto.randomUUID(), name: 'Short Story' },
    { id: crypto.randomUUID(), name: 'Novella' },
    { id: crypto.randomUUID(), name: 'Poetry' },
    { id: crypto.randomUUID(), name: 'Drama' },
    { id: crypto.randomUUID(), name: 'Science Fiction' },
    { id: crypto.randomUUID(), name: 'Fantasy' },
    { id: crypto.randomUUID(), name: 'Detective' },
    { id: crypto.randomUUID(), name: 'Adventure' },
    { id: crypto.randomUUID(), name: 'Biography' },
    { id: crypto.randomUUID(), name: 'Historical Fiction' },
    { id: crypto.randomUUID(), name: 'Horror' },
    { id: crypto.randomUUID(), name: 'Romance' },
    { id: crypto.randomUUID(), name: 'Thriller' },
  ]);
  private platformId = inject(PLATFORM_ID);

  //localStorage для авторів та жанрів
  constructor(){
    if(isPlatformBrowser(this.platformId)){ // localStorage зчитується з бекенду тому потрібна перевірка щоб він працював
      const authors = localStorage.getItem('authors');
      const genres = localStorage.getItem('genres');

      if (authors) {
        this.authors.set(JSON.parse(authors));
      }
      if (genres) {
        const parsed = JSON.parse(genres);
        if (parsed.length > 0) {
          this.genres.set(parsed);
        } 
      }
      //effect  щоб не дублюватись в методах. так данні будуть зберігатись автоматично
      effect(() => {
        localStorage.setItem('authors', JSON.stringify(this.authors()));
      });
      effect(() => {
        localStorage.setItem('genres', JSON.stringify(this.genres()));
      })
    }
    
  }

  getAuthors(){
    return this.authors.asReadonly();
  }

  getGenres(){
    return this.genres.asReadonly();
  }

  addAuthor(author: Author){
    this.authors.update(current => [...current, author]);
  }

  addGenre(genre: Genre){
    this.genres.update(current => [...current, genre]);
  }

  addBook(authorId: string, book: Book){
    this.authors.update(current =>
        current.map(a => a.id === authorId 
            ? { ...a, books: [...a.books, book] }  // знайшли автора — додаємо книгу
            : a  // інші автори без змін
        )
    );
  }

  deleteAuthor(id: string){
    this.authors.update(current => current.filter(a => a.id !== id));
  }

  deleteGenre(id: string){
    this.genres.update(current => current.filter(g => g.id !== id));
  }

  deleteBook(authorId: string, bookId: string){
    this.authors.update(current =>
        current.map(a => a.id === authorId
            ? { ...a, books: a.books.filter(b => b.id !== bookId) }
            : a
        )
    );
  }

  updateAuthor(updated: Author){
    this.authors.update(current => current.map(a => a.id === updated.id ? updated : a));
  }

  updateGenre(updated: Genre){
    this.genres.update(current => current.map(g => g.id === updated.id ? updated : g));
  }

  updateBook(authorId: string, updated: Book){
    this.authors.update(current =>
        current.map(a => a.id === authorId
            ? { ...a, books: a.books.map(b => b.id === updated.id ? updated : b) }
            : a
        )
    );
  }
}
