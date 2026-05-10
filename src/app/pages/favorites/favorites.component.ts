import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CryptoService } from '../../core/services/crypto.service';
import { FavoritesService } from '../../core/services/favorites.service';
import { Coin } from '../../core/models/coin.model';
import { CoinCardComponent } from '../../shared/components/coin-card/coin-card.component';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    CoinCardComponent,
    MatButtonModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './favorites.component.html',
  styleUrl: './favorites.component.scss',
})
export class FavoritesComponent {
  private api = inject(CryptoService);
  fav = inject(FavoritesService);

  all = signal<Coin[]>([]);
  loading = signal(true);

  filtered = computed(() =>
    this.all().filter(c => this.fav.favorites().includes(c.id))
  );

  constructor() {
    this.api.getMarkets('eur', 100, 1).subscribe({
      next: data => { this.all.set(data); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }
}
