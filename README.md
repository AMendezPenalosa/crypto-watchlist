# Crypto Watchlist

Aplicación Angular del proyecto final de **Programming Financial Mobile Applications**.

Permite consultar el listado de criptomonedas en tiempo real desde la API pública de **CoinGecko**, ver el detalle de cada activo y guardar una lista de favoritos en `localStorage`. Sin backend, sin login, sin cookies, sin recogida de datos personales.

---

## Stack

- Angular 19 + TypeScript (standalone components)
- Angular Material
- HttpClient + RxJS
- API: https://api.coingecko.com/api/v3 (sin API key)
- Persistencia: `localStorage`
- Despliegue: GitHub Pages

---

## Requisitos previos

- Node.js 20.x o superior
- npm 10.x o superior

Comprueba que estén instalados:
```bash
node --version
npm --version
```

---

## Instalación

```bash
npm install
```

---

## Ejecutar en local

```bash
npm start
```

Se abrirá automáticamente en http://localhost:4200

---

## Build de producción

```bash
npm run build:prod
```

Genera la app optimizada en `dist/crypto-watchlist/browser` con `--base-href "/crypto-watchlist/"`.

---

## Despliegue en GitHub Pages

1. Crea un repositorio en GitHub llamado **`crypto-watchlist`**.
2. Sube el código:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<TU_USUARIO>/crypto-watchlist.git
   git push -u origin main
   ```
3. Despliega:
   ```bash
   npm run deploy
   ```
4. Activa GitHub Pages en `Settings → Pages → Source: gh-pages`.
5. La app estará disponible en:
   `https://<TU_USUARIO>.github.io/crypto-watchlist/`

> Si el repositorio se llama distinto, cambia el `--base-href` en `package.json` (script `build:prod`) y el path al desplegar.

---

## Estructura

```
src/app/
├── core/
│   ├── models/coin.model.ts
│   └── services/
│       ├── crypto.service.ts        # llamadas a CoinGecko
│       └── favorites.service.ts     # localStorage + signals
├── shared/components/coin-card/     # tarjeta reutilizable
└── pages/
    ├── home/                        # landing
    ├── market/                      # listado (nivel 1)
    ├── detail/                      # detalle (nivel 2)
    └── favorites/                   # favoritos
```

---

## Rutas

- `/`            → Home
- `/market`      → Listado de criptomonedas
- `/market/:id`  → Detalle de la criptomoneda
- `/favorites`   → Lista de favoritos guardados

Se utiliza **hash routing** (`/#/market`) para evitar errores 404 al refrescar en GitHub Pages.

---

## Privacidad

- No se recoge ningún dato personal.
- `localStorage` solo almacena IDs de criptomonedas marcadas como favoritas (clave `cw_favorites_v1`).
- No se utilizan cookies propias.
- No hay autenticación ni registro.
- Cumple RGPD y LO 3/2018 al no realizar tratamiento de datos personales.
