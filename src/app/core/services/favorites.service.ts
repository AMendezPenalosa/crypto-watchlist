import { Injectable, signal } from '@angular/core';

const KEY = 'cw_favorites_v1';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private _favs = signal<string[]>(this.read());
  favorites = this._favs.asReadonly();

  isFavorite(id: string): boolean {
    return this._favs().includes(id);
  }

  toggle(id: string): void {
    const current = this._favs();
    const next = current.includes(id)
      ? current.filter(x => x !== id)
      : [...current, id];
    this._favs.set(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  }

  private read(): string[] {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) as string[] : [];
    } catch {
      return [];
    }
  }
}
