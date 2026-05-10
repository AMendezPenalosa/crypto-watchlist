import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Coin, CoinDetail } from '../models/coin.model';

@Injectable({ providedIn: 'root' })
export class CryptoService {
  private http = inject(HttpClient);
  private base = 'https://api.coingecko.com/api/v3';

  getMarkets(vs: string = 'eur', perPage: number = 50, page: number = 1): Observable<Coin[]> {
    const url =
      `${this.base}/coins/markets` +
      `?vs_currency=${vs}` +
      `&order=market_cap_desc` +
      `&per_page=${perPage}` +
      `&page=${page}` +
      `&sparkline=false` +
      `&price_change_percentage=24h`;
    return this.http.get<Coin[]>(url);
  }

  getCoin(id: string): Observable<CoinDetail> {
    const url =
      `${this.base}/coins/${id}` +
      `?localization=false&tickers=false&community_data=false&developer_data=false`;
    return this.http.get<CoinDetail>(url);
  }
}
