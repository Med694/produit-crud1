import { Routes } from '@angular/router';
import { ProduitComponent } from './components/produit/produit.component';
import { CategorieComponent } from './components/categorie/categorie.component';

export const routes: Routes = [
  { path: 'produits', component: ProduitComponent },
  { path: 'categories', component: CategorieComponent },
  { path: '', redirectTo: 'produits', pathMatch: 'full' },
  { path: '**', redirectTo: 'produits' }
];
