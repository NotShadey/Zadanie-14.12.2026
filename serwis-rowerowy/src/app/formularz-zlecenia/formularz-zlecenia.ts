import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NoweZlecenie, USLUGI } from '../zlecenie';

@Component({
  selector: 'app-formularz-zlecenia',
  imports: [FormsModule],
  templateUrl: './formularz-zlecenia.html',
  styleUrl: './formularz-zlecenia.css',
})
export class FormularzZlecenia {
  readonly dodano = output<NoweZlecenie>();
  readonly uslugi = USLUGI;

  klient = '';
  usluga = '';
  koszt: number | null = null;
  bledy: string[] = [];

  dodaj(): void {
    const klient = this.klient.trim();
    const koszt = this.koszt;

    this.bledy = [];
    if (klient.length < 3) {
      this.bledy.push('Klient musi zawierać co najmniej 3 znaki.');
    }
    if (!this.usluga) {
      this.bledy.push('Wybierz usługę.');
    }
    if (typeof koszt !== 'number' || !Number.isFinite(koszt) || koszt <= 0) {
      this.bledy.push('Koszt musi być liczbą większą od zera.');
    }
    if (this.bledy.length > 0) {
      return;
    }

    this.dodano.emit({ klient, usluga: this.usluga, koszt: koszt as number });
    this.klient = '';
    this.usluga = '';
    this.koszt = null;
  }
}
