import { Component, OnInit } from '@angular/core';
import { Produit } from '../../models/produit';
import { ProduitService } from '../../services/produit.service';
import { Categorie } from '../../models/categorie';
import { CategorieService } from '../../services/categorie.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-produit',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './produit.component.html',
})
export class ProduitComponent implements OnInit {
  produits: Produit[] = [];
  categories: Categorie[] = [];

  showForm = false;

  newProduit: Produit = {
    id: 0,
    nom: '',
    prix: 0,
    categorieId: 0,
  };

  constructor(
    private produitService: ProduitService,
    private categorieService: CategorieService
  ) {}

  ngOnInit(): void {
    this.loadProduits();
    this.loadCategories();
  }

  loadProduits() {
    this.produitService.getAll().subscribe({
      next: (data) => (this.produits = data),
      error: (err) => console.error(err),
    });
  }

  loadCategories() {
    this.categorieService.getAll().subscribe({
      next: (data) => (this.categories = data),
      error: (err) => console.error(err),
    });
  }

  getCategorieNom(id: number): string {
    const cat = this.categories.find((c) => c.id === id);
    return cat ? cat.nom : 'Inconnue';
  }

  addProduit() {
    this.produitService.create(this.newProduit).subscribe({
      next: (p) => {
        this.produits.push(p); // ajouter à la liste affichée
        this.showForm = false;
        this.newProduit = { id: 0, nom: '', prix: 0, categorieId: 0 };
      },
      error: (err) => console.error(err),
    });
  }
}
