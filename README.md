# Serwis rowerowy

Aplikacja webowa do zarządzania zleceniami serwisu rowerowego. Działa w całości w przeglądarce, bez własnego serwera API. Dane są zapisywane w `localStorage`.

![Działająca aplikacja](dokumentacja/aplikacja.png)

## Technologie

| Technologia | Wersja |
|---|---|
| Angular (komponenty standalone, sygnały) | 22.3 |
| TypeScript | 6.0 |
| HTML + własny arkusz CSS (bez bibliotek UI) | – |
| Node.js / npm | 22.x / 10.x |
| Przechowywanie danych | `localStorage` przeglądarki |

## Uruchomienie

```bash
cd serwis-rowerowy
npm install
npm start
```

Następnie otwórz w przeglądarce **http://localhost:4200**.

Jeśli masz zainstalowane Angular CLI globalnie, zamiast `npm start` możesz wpisać `ng serve`.

Build produkcyjny:

```bash
npm run build
```

Wynik trafia do `serwis-rowerowy/dist/serwis-rowerowy/browser`.

Katalog `node_modules` nie jest dołączony do repozytorium (wyklucza go `.gitignore`). Odtwarza go `npm install`.

## Struktura projektu

```
serwis-rowerowy/src/
├── styles.css                          globalny arkusz: kolory, pola, przyciski
└── app/
    ├── zlecenie.ts                     interfejs Zlecenie, typ statusu, lista usług
    ├── zlecenia.service.ts             stan aplikacji, localStorage, podsumowanie
    ├── app.ts / app.html / app.css     komponent główny: nagłówek, układ, podsumowanie
    ├── formularz-zlecenia/             komponent formularza dodawania + walidacja
    └── lista-zlecen/                   komponent wyszukiwarki, filtra i tabeli
dokumentacja/
├── aplikacja.png                       zrzut działającej aplikacji
└── walidacja.png                       zrzut przykładu walidacji formularza
```

## Opis wykonanych funkcji

### Model danych

Interfejs `Zlecenie` ma pola `id: number`, `klient: string`, `usluga: string`, `koszt: number` i `status: string`. Status jest zawężony do typu `'Oczekujące' | 'Zrealizowane'`, więc TypeScript nie pozwoli wpisać innej wartości.

### Komponenty i przekazywanie danych

- **`FormularzZlecenia`**: formularz z polami *Klient*, *Usługa* (Przegląd, Wymiana dętki, Regulacja hamulców, Inna) i *Koszt* oraz przyciskiem **Dodaj**. Po poprawnej walidacji wysyła zdarzenie `(dodano)` z danymi nowego zlecenia.
- **`ListaZlecen`**: otrzymuje zlecenia przez wejście `[zlecenia]`. Wyświetla wyszukiwarkę, filtr statusu i tabelę. Kliknięcia przycisków przekazuje do rodzica zdarzeniami `(zrealizuj)` i `(usun)` z identyfikatorem zlecenia.
- **`App`** (komponent główny) łączy oba komponenty z serwisem `ZleceniaService` i wyświetla podsumowanie.

### Dodawanie i walidacja

- Klient po usunięciu skrajnych spacji musi mieć co najmniej 3 znaki.
- Usługa musi być wybrana.
- Koszt musi być liczbą większą od zera.
- Przy błędzie wyświetlany jest komunikat i nic nie jest zapisywane.
- Nowe zlecenie dostaje unikalne ID (największe istniejące ID + 1) i status *Oczekujące*. Po dodaniu formularz jest czyszczony.

![Walidacja formularza](dokumentacja/walidacja.png)

### Tabela i operacje

- Kolumny: ID, Klient, Usługa, Koszt, Status, Operacje. Koszt jest pokazywany z dokładnością do dwóch miejsc po przecinku, w formacie polskim (`120,00`).
- **Zrealizuj** zmienia status na *Zrealizowane*. Dla zrealizowanych zleceń przycisk jest wyłączony.
- **Usuń** pyta o potwierdzenie (`confirm`) i dopiero wtedy usuwa zlecenie.

### Filtrowanie

Filtr statusu (Wszystkie / Oczekujące / Zrealizowane) i wyszukiwanie po nazwie klienta, bez rozróżniania wielkości liter, działają jednocześnie.

### Podsumowanie

Pod tabelą są wyświetlane: liczba wszystkich zleceń, liczba oczekujących oraz przychód, czyli suma kosztów zleceń zrealizowanych. Podsumowanie zawsze dotyczy całej listy, niezależnie od filtrów.

### localStorage

- Przy pierwszym uruchomieniu, gdy w `localStorage` nie ma zapisu, aplikacja wczytuje 3 zlecenia początkowe.
- Każde dodanie, zmiana statusu i usunięcie zapisuje listę pod kluczem `serwis-rowerowy-zlecenia`.
- Po odświeżeniu strony dane są odtwarzane, również pusta lista. Pusta lista nie przywraca danych początkowych.
- Żeby wrócić do danych początkowych, usuń ten klucz w narzędziach przeglądarki (F12 → Application → Local Storage).

## Testy

Każdy test zaczyna się od danych początkowych.

| Test | Oczekiwany rezultat | Wynik |
|---|---|---|
| Dodaj poprawne zlecenie o koszcie 50 zł | 4 zlecenia, 3 oczekujące; formularz wyczyszczony | ✅ |
| Dodaj zlecenie o koszcie 0 zł | Komunikat błędu; liczba zleceń bez zmian | ✅ |
| Zrealizuj zlecenie ID 1 | 1 oczekujące; suma zrealizowanych: 165,00 zł | ✅ |
| Wybierz filtr Zrealizowane i wpisz JAN | Widoczny tylko Jan Nowak | ✅ |
| Usuń zlecenie ID 2 i odśwież stronę | 2 zlecenia; suma zrealizowanych: 0,00 zł | ✅ |
| Usuń wszystkie zlecenia i odśwież | Pusta lista; wszystkie wartości podsumowania równe 0 | ✅ |
