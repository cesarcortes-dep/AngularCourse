import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-usuarios',
  imports: [],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})
export class Usuarios {
  constructor() {}
  counter = 10;
  counterSignal = signal(10);

  increaseBy(value: number) {
    this.counter += value;
  }
  decreaseBy(value: number) {
    this.counter -= value;
  }

  reset() {
    this.counter = 0;
    this.counterSignal.update((current) => 0);
  }
}
