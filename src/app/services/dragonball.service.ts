import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DragonBallService {
  characters = signal<Character[]>([
    { id: 1, name: 'Goku', power: 9001 },
    { id: 2, name: 'Vegeta', power: 8000 },
  ]);

  addCharacter(character: Character) {
    this.characters.update((chars) => [...chars, character]);
  }
}
