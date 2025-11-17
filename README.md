# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    # Minimal Movies – React + Vite + TMDB + GitHub Actions

    Ta aplikacja to minimalistyczna wyszukiwarka filmów oparta o:

    - React + TypeScript + Vite
    - integrację z zewnętrznym API TMDB (The Movie Database)
    - nowoczesny, ciemny wygląd (custom CSS)
    - pipeline CI w GitHub Actions (lint + build)

    > Uwaga: musisz posiadać własny klucz API TMDB. Nie commituj go nigdy do repo – używaj zmiennych środowiskowych i GitHub Secrets.

    ## Uruchomienie lokalnie

    1. Zainstaluj zależności:

    ```bash
    npm install
    ```

    2. Utwórz plik `.env.local` w katalogu głównym projektu:

    ```text
    VITE_TMDB_API_KEY=twoj_klucz_z_tmdb
    ```

    3. Uruchom aplikację w trybie deweloperskim:

    ```bash
    npm run dev
    ```

    4. Otwórz adres, który poda Vite (domyślnie `http://localhost:5173`).

    ## Dobre praktyki użyte w projekcie

    - **Brak klucza API w repo** – TMDB key jest przechowywany w `.env.local` (ignorowany przez `.gitignore`).
    - **Spójny design** – customowe style w `src/App.css` tworzą minimalistyczny, nowoczesny UI.
    - **Podział odpowiedzialności** – logika komunikacji z API zamknięta w komponencie React, łatwa do rozwinięcia o dodatkowe funkcje.

    ## GitHub Actions (CI)

    W katalogu `.github/workflows` znajduje się workflow `ci.yml`, który:

    1. Uruchamia się na `push` i `pull_request` do gałęzi `main`.
    2. Buduje projekt:
       - `npm ci`
       - `npm run lint`
       - `npm run build`
    3. Podczas buildu korzysta z `VITE_TMDB_API_KEY` przekazanego jako GitHub Secret.

    ### Konfiguracja GitHub Secrets

    W repozytorium na GitHubie wejdź w:

    - `Settings` → `Secrets and variables` → `Actions` → `New repository secret`
    - dodaj secret o nazwie `VITE_TMDB_API_KEY` z tym samym kluczem, którego używasz lokalnie.

    ## Użycie w GitHub Codespaces

    - Codespaces daje spójne środowisko dla całego zespołu.
    - Możesz dodać swój klucz TMDB jako secret na poziomie Codespace (lub użyć repo secrets), dzięki czemu nie trzymasz go w plikach.

    Przykładowy workflow pracy:

    1. Otwórz repo w Codespaces.
    2. Uruchom `npm install` oraz `npm run dev` z terminala w Codespaces.
    3. Rozwijaj UI/feature’y korzystając z Copilota jako asystenta – ale weryfikuj wymagania samodzielnie.
