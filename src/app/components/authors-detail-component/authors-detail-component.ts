import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LibraryService } from '../../services/library-service';
import { DatePipe } from '@angular/common';
import { Dialog } from '@angular/cdk/dialog';
import { BookFormComponent } from '../book-form-component/book-form-component';
import { Book } from '../../interfaces/book';
import { Router } from '@angular/router';

@Component({
  selector: 'app-authors-detail-component',
  imports: [DatePipe],
  templateUrl: './authors-detail-component.html',
  styleUrl: './authors-detail-component.scss',
})
export class AuthorsDetailComponent {
  private libraryService = inject(LibraryService);
  private route = inject(ActivatedRoute);
  private dialog = inject(Dialog);
  private router = inject(Router);
   
  // snapshot - "знімок" поточного стану маршруту. paramMap - Map всіх параметрів з URL
  authorId = this.route.snapshot.paramMap.get('id')!;  
  genres = this.libraryService.getGenres();
  searchQuery = signal('');

  //пошук книг за назвою
  filteredBooks = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const books = this.author()?.books ?? [];

    if(!query) return books;

    return books.filter(b => b.name.toLowerCase().includes(query));
  });

  goBack() {
    this.router.navigate(['/authors']);
  }

  author = computed(() => 
    this.libraryService.getAuthors()().find(a => a.id === this.authorId) //()() - викликаємо signal → отримуємо Author[]
  );

  openAddBook(){
    this.dialog.open(BookFormComponent, {
      data: {authorId: this.authorId}
    });
  }

  openEditBook(book: Book){
    this.dialog.open(BookFormComponent, {
      data: {authorId: this.authorId, book}
    });
  }

  deleteBook(bookId: string){
    if (confirm('Are you sure you want to delete this book?')) {
      this.libraryService.deleteBook(this.authorId, bookId);
    }
  }

  getGenreName(genreId: string): string {
    return this.genres().find(g => g.id === genreId)?.name ?? 'Unknown';
  } 
}
