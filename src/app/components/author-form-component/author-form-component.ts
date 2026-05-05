import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Author } from '../../interfaces/author';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { LibraryService } from '../../services/library-service';

@Component({
  selector: 'app-author-form-component',
  imports: [ReactiveFormsModule],
  templateUrl: './author-form-component.html',
  styleUrl: './author-form-component.scss',
})
export class AuthorFormComponent {
  private fb = inject(FormBuilder);
  private dialogRef = inject(DialogRef);
  private libraryService = inject(LibraryService);

  data = inject<Author | null>(DIALOG_DATA, {optional: true}); //DIALOG_DATA з { optional: true } означає що якщо дані не передали (додавання) — буде null замість помилки.

  form = this.fb.group({
    name: ['', Validators.required],
    secName: ['', Validators.required],
    thirdName: [''],
    dateOfBirth: [null, Validators.required],
  });

  onSubmit(){
    if (this.form.invalid) return;

    if (this.data) {
      const updateAuthor: Author = {
        id: this.data.id,
        books: this.data.books,
        name: this.form.value.name!,
        secName: this.form.value.secName!,
        thirdName: this.form.value.thirdName ?? '',
        dateOfBirth: new Date(this.form.value.dateOfBirth!),
      };
      this.libraryService.updateAuthor(updateAuthor);
    }else{
      const newAuthor: Author = {
        id: crypto.randomUUID(),
        name: this.form.value.name!, //! —  це не null
        secName: this.form.value.secName!, 
        thirdName: this.form.value.thirdName ?? '', //?? — якщо значення null або undefined — підставляється те що після ??
        dateOfBirth: new Date(this.form.value.dateOfBirth!), 
        books: []  
      };
      this.libraryService.addAuthor(newAuthor);
    }
    this.dialogRef.close();
  }

  onCancel(){
    this.dialogRef.close();
  }
}
