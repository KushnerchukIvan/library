import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DialogRef, DIALOG_DATA, Dialog } from '@angular/cdk/dialog';
import { LibraryService } from '../../services/library-service';
import { Book } from '../../interfaces/book';
import { BookDialogData } from '../../interfaces/book-dialog-data';

@Component({
  selector: 'app-book-form-component',
  imports: [ReactiveFormsModule],
  templateUrl: './book-form-component.html',
  styleUrl: './book-form-component.scss',
})
export class BookFormComponent {
  private fb = inject(FormBuilder);
  private dialogRef = inject(DialogRef);
  private libraryService = inject(LibraryService);

  data = inject<BookDialogData>(DIALOG_DATA);
  genres = this.libraryService.getGenres();

  form = this.fb.group({
    name: [this.data.book?.name ?? '', Validators.required],
    pages: [this.data.book?.pages ?? null, [Validators.required, Validators.min(1)]],
    genreId: [this.data.book?.genreId ?? '', Validators.required],
  });

  onSubmit(){
    if (this.form.invalid) return;

    const book: Book = {
      id: this.data.book?.id ?? crypto.randomUUID(),
      name: this.form.value.name!,
      pages: Number(this.form.value.pages),
      genreId: this.form.value.genreId!,
    };

    if (this.data.book) {
      this.libraryService.updateBook(this.data.authorId, book);
    }else {
      this.libraryService.addBook(this.data.authorId, book);
    }
    this.dialogRef.close();
  }

  onCancel(){
    this.dialogRef.close();
  }
}
