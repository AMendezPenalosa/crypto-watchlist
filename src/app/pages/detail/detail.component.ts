import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CryptoService } from '../../core/services/crypto.service';
import { CoinDetail } from '../../core/models/coin.model';
import { FavoritesService } from '../../core/services/favorites.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss',
})
export class DetailComponent {
  private route = inject(ActivatedRoute);
  private api = inject(CryptoService);
  fav = inject(FavoritesService);

  coin = signal<CoinDetail | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error.set('Identificador inválido.');
      this.loading.set(false);
      return;
    }
    this.api.getCoin(id).subscribe({
      next: c => { this.coin.set(c); this.loading.set(false); },
      error: () => { this.error.set('No se pudo cargar el detalle.'); this.loading.set(false); },
    });
  }
}
