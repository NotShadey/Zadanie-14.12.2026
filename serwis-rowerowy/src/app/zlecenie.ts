export type StatusZlecenia = 'Oczekujące' | 'Zrealizowane';

export interface Zlecenie {
  id: number;
  klient: string;
  usluga: string;
  koszt: number;
  status: StatusZlecenia;
}

export interface NoweZlecenie {
  klient: string;
  usluga: string;
  koszt: number;
}

export const USLUGI = ['Przegląd', 'Wymiana dętki', 'Regulacja hamulców', 'Inna'];
