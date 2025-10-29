import { effect, Injectable, signal } from '@angular/core';

const LoadFromLocalStorage = (): Character[] => {
  const characters = localStorage.getItem('characters');

  return characters ? JSON.parse(characters) : [];
};
@Injectable({ providedIn: 'root' })
export class DragonBallService {
  characters = signal<Character[]>(LoadFromLocalStorage());

  saveToLocalStorage = effect(() => {
    localStorage.setItem('characters', JSON.stringify(this.characters()));
  });

  addCharacter(character: Character) {
    this.characters.update((chars) => [...chars, character]);
  }
}
