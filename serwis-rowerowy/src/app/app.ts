import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormularzZlecenia } from './formularz-zlecenia/formularz-zlecenia';
import { ListaZlecen } from './lista-zlecen/lista-zlecen';
import { ZleceniaService } from './zlecenia.service';

@Component({
  selector: 'app-root',
  imports: [FormularzZlecenia, ListaZlecen, DecimalPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly serwis = inject(ZleceniaService);
}
