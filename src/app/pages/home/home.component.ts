import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatCardModule, MatIconModule],
  template: `
    <mat-card class="hero">
      <mat-card-title>Crypto Watchlist</mat-card-title>
      <mat-card-subtitle>
        Sigue el precio de las principales criptomonedas y guarda tus favoritas.
      </mat-card-subtitle>
      <mat-card-content>
        <p>
          Datos en directo desde la API pública de CoinGecko.
          Tus favoritos se guardan en tu propio navegador,
          sin registro, sin cookies y sin recogida de datos personales.
        </p>
        <ul class="features">
          <li><mat-icon>list</mat-icon> Listado de criptomonedas</li>
          <li><mat-icon>info</mat-icon> Detalle de cada activo</li>
          <li><mat-icon>star</mat-icon> Favoritos persistentes en tu navegador</li>
          <li><mat-icon>devices</mat-icon> Diseño responsive móvil y escritorio</li>
        </ul>
      </mat-card-content>
      <mat-card-actions>
        <a mat-raised-button color="primary" routerLink="/market">Ver mercado</a>
        <a mat-button routerLink="/favorites">Mis favoritos</a>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [`
    .hero { padding: 1.5rem; }
    .features { list-style: none; padding: 0; display: grid; gap: 0.5rem; }
    .features li { display: flex; align-items: center; gap: 0.5rem; }
  `],
})
export class HomeComponent {}
