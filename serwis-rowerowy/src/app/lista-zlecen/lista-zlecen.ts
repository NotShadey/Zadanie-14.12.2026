import { Component, computed, input, output, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Zlecenie } from '../zlecenie';

type FiltrStatusu = 'Wszystkie' | 'Oczekujące' | 'Zrealizowane';

@Component({
  selector: 'app-lista-zlecen',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './lista-zlecen.html',
  styleUrl: './lista-zlecen.css',
})
export class ListaZlecen {
  readonly zlecenia = input.required<Zlecenie[]>();
  readonly zrealizuj = output<number>();
  readonly usun = output<number>();

  readonly filtry: FiltrStatusu[] = ['Wszystkie', 'Oczekujące', 'Zrealizowane'];
  readonly szukanaFraza = signal('');
  readonly filtrStatusu = signal<FiltrStatusu>('Wszystkie');

  readonly widoczne = computed(() => {
    const fraza = this.szukanaFraza().trim().toLocaleLowerCase('pl');
    const status = this.filtrStatusu();
    return this.zlecenia().filter(
      (z) =>
        (status === 'Wszystkie' || z.status === status) &&
        z.klient.toLocaleLowerCase('pl').includes(fraza),
    );
  });

  potwierdzUsuniecie(z: Zlecenie): void {
    if (confirm(`Czy na pewno usunąć zlecenie nr ${z.id} (${z.klient})?`)) {
      this.usun.emit(z.id);
    }
  }
}
