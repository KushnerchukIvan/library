import { Component, inject, signal } from '@angular/core';
import { LibraryService } from '../../services/library-service';
import { Dialog } from '@angular/cdk/dialog';
import { Genre } from '../../interfaces/genre';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-genres-list-component',
  imports: [FormsModule],
  templateUrl: './genres-list-component.html',
  styleUrl: './genres-list-component.scss',
})
export class GenresListComponent {
  private libraryService = inject(LibraryService);

  genres = this.libraryService.getGenres();

  newGenreName = '';
  editingGenre: Genre | null = null;
  editName = '';

  addGenre(){
    if(!this.newGenreName.trim()) return;

    this.libraryService.addGenre({
      id: crypto.randomUUID(),
      name: this.newGenreName.trim()
    });

    this.newGenreName = '';
  }

  startEdit(genre: Genre){
    this.editingGenre = genre;
    this.editName = genre.name;
  }

  saveEdit(){
    if(!this.editName.trim() || !this.editingGenre) return;

    this.libraryService.updateGenre({
      ...this.editingGenre,
      name: this.editName.trim()
    });
    this.editingGenre = null;
  }

  deleteGenre(id: string){
    if (confirm('Are you sure you want to delete this genre?')) {
      this.libraryService.deleteGenre(id);
    }
  }
}
