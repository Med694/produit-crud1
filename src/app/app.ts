import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive], // ✅ ajouter RouterLink et RouterLinkActive
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class App {
  title = signal('crud-produit1');
}
