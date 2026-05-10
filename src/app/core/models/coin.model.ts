export interface Coin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  price_change_percentage_24h: number;
}

export interface CoinDetail {
  id: string;
  symbol: string;
  name: string;
  image: { large: string };
  description: { en: string };
  market_data: {
    current_price: { eur: number };
    market_cap: { eur: number };
    price_change_percentage_24h: number;
    high_24h: { eur: number };
    low_24h: { eur: number };
  };
  links: { homepage: string[] };
}
