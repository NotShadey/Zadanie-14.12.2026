import { Injectable, computed, signal } from '@angular/core';
import { NoweZlecenie, Zlecenie } from './zlecenie';

const KLUCZ = 'serwis-rowerowy-zlecenia';

const DANE_POCZATKOWE: Zlecenie[] = [
  { id: 1, klient: 'Anna Kowalska', usluga: 'Przegląd', koszt: 120, status: 'Oczekujące' },
  { id: 2, klient: 'Jan Nowak', usluga: 'Wymiana dętki', koszt: 45, status: 'Zrealizowane' },
  { id: 3, klient: 'Ewa Wiśniewska', usluga: 'Regulacja hamulców', koszt: 80, status: 'Oczekujące' },
];

@Injectable({ providedIn: 'root' })
export class ZleceniaService {
  private readonly lista = signal<Zlecenie[]>(this.wczytaj());

  readonly zlecenia = this.lista.asReadonly();
  readonly liczbaWszystkich = computed(() => this.lista().length);
  readonly liczbaOczekujacych = computed(
    () => this.lista().filter((z) => z.status === 'Oczekujące').length,
  );
  readonly przychod = computed(() =>
    this.lista()
      .filter((z) => z.status === 'Zrealizowane')
      .reduce((suma, z) => suma + z.koszt, 0),
  );

  dodaj(dane: NoweZlecenie): void {
    const noweId = this.lista().reduce((max, z) => Math.max(max, z.id), 0) + 1;
    const zlecenie: Zlecenie = { id: noweId, ...dane, status: 'Oczekujące' };
    this.ustaw([...this.lista(), zlecenie]);
  }

  zrealizuj(id: number): void {
    this.ustaw(
      this.lista().map((z) => (z.id === id ? { ...z, status: 'Zrealizowane' as const } : z)),
    );
  }

  usun(id: number): void {
    this.ustaw(this.lista().filter((z) => z.id !== id));
  }

  private ustaw(nowa: Zlecenie[]): void {
    this.lista.set(nowa);
    localStorage.setItem(KLUCZ, JSON.stringify(nowa));
  }

  private wczytaj(): Zlecenie[] {
    const zapis = localStorage.getItem(KLUCZ);
    if (zapis === null) {
      localStorage.setItem(KLUCZ, JSON.stringify(DANE_POCZATKOWE));
      return DANE_POCZATKOWE.map((z) => ({ ...z }));
    }
    try {
      const dane = JSON.parse(zapis);
      return Array.isArray(dane) ? dane : [];
    } catch {
      return [];
    }
  }
}
