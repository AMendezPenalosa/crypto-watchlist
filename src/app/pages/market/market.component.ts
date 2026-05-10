import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CryptoService } from '../../core/services/crypto.service';
import { Coin } from '../../core/models/coin.model';
import { CoinCardComponent } from '../../shared/components/coin-card/coin-card.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-market',
  standalone: true,
  imports: [CommonModule, CoinCardComponent, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  templateUrl: './market.component.html',
  styleUrl: './market.component.scss',
})
export class MarketComponent {
  private api = inject(CryptoService);

  coins = signal<Coin[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor() {
    this.refresh();
  }

  refresh(): void {
    this.loading.set(true);
    this.error.set(null);
    this.api.getMarkets('eur', 50, 1).subscribe({
      next: data => {
        this.coins.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los datos. Inténtalo más tarde.');
        this.loading.set(false);
      },
    });
  }
}
