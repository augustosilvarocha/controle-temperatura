import { Component, input, computed } from '@angular/core';

@Component({
  selector: 'app-alarme',
  imports: [],
  templateUrl: './alarme.html',
  styleUrl: './alarme.css',
})
export class Alarme {
  temperatura = input.required<number>();
  status = computed(() => {
    return this.temperatura() > 80 ? "PERIGO: Superaquecimento!" : "Normal";
  });
}
