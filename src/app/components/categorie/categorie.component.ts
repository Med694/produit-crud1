import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Categorie } from '../../models/categorie';
import { CategorieService } from '../../services/categorie.service';

@Component({
  selector: 'app-categorie',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categorie.component.html',
})
export class CategorieComponent implements OnInit {
  categories: Categorie[] = [];

  constructor(private categorieService: CategorieService) {}

  ngOnInit(): void {
    this.categorieService.getAll().subscribe(data => {
      this.categories = data;
    });
  }
}
