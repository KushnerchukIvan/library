import { Routes } from '@angular/router';
import { AuthorsListComponent } from './components/authors-list-component/authors-list-component';
import { AuthorsDetailComponent } from './components/authors-detail-component/authors-detail-component';
import { GenresListComponent } from './components/genres-list-component/genres-list-component';

export const routes: Routes = [
    {path: 'authors', component: AuthorsListComponent},
    {path: 'authors/:id', component: AuthorsDetailComponent},
    {path: 'genres', component: GenresListComponent},
    {path: '', redirectTo: 'authors', pathMatch: 'full'},
];
