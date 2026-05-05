import { Component, computed, inject, signal } from '@angular/core';
import { LibraryService } from '../../services/library-service';
import { Dialog } from '@angular/cdk/dialog';
import { AuthorFormComponent } from '../author-form-component/author-form-component';
import { Author } from '../../interfaces/author';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-authors-list-component',
  imports: [DatePipe],
  templateUrl: './authors-list-component.html',
  styleUrl: './authors-list-component.scss',
})
export class AuthorsListComponent {
  private libraryService = inject(LibraryService);
  private dialog = inject(Dialog);
  private router = inject(Router)

  authors = this.libraryService.getAuthors();

  sortColumn = signal<'secName' | 'name' | 'dateOfBirth'>('secName'); // по якому стовпцю сортуємо, початкове значення 'secName'
  sortDirection = signal<'asc' | 'desc'>('asc'); //напрямок сортування, початкове значення 'asc'

  sortedAuthors = computed(() => { //computed()  Він автоматично перераховується коли змінюються sortColumn, sortDirection або authors. Схоже на effect але повертає значення.
    const col = this.sortColumn(); //читаємо поточні значення signals
    const dir = this.sortDirection(); //читаємо поточні значення signals

    return [...this.authors()].sort((a,b) => { //... — розпаковуємо масив в новий, щоб не змінювати оригінал .sort((a, b)) — a і b це два сусідніх автори які порівнюються між собою
      const valA = a[col] ?? ''; //Якщо col = 'secName' то a[col] = a.secName. ?? '' — якщо undefined підставляємо порожній рядок.
      const valB = b[col] ?? '';
      if(valA < valB) return dir === 'asc' ? -1 : 1; //.sort() очікує від функції три варіанти відповіді: -1 — a іде перед b   
      if(valA > valB) return dir === 'asc' ? 1 : -1; // 1 — b іде перед a
      return 0; // 0 — рівні, порядок не змінюється / При asc — менше вперед, при desc — більше вперед.
    });
  });

  sort(column:'secName' | 'name' | 'dateOfBirth'){
    if(this.sortColumn() === column) {
      // клікнули на той самий стовпець — перемикаємо напрямок
      this.sortDirection.update(d => d === 'asc' ? 'desc' : 'asc');
    }else {
      // клікнули на інший стовпець — міняємо колонку, скидаємо на asc
      this.sortColumn.set(column);
      this.sortDirection.set('asc');
    }
  }

  openAddAuthor(){
    this.dialog.open(AuthorFormComponent);
  }

  deleteAuthor(id: string){
    if (confirm('Are you sure you want to delete this author?')) {
      this.libraryService.deleteAuthor(id);
    }
  }

  goToDetail(id: string){
    this.router.navigate(['/authors', id]);
  }

  openEditAuthor(author: Author){
    this.dialog.open(AuthorFormComponent, {
      data: author
    });
  }
  
}
