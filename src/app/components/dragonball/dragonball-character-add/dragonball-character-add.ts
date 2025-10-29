import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';

@Component({
  selector: 'dragonball-character-add',
  imports: [],
  templateUrl: './dragonball-character-add.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DragonballCharacterAdd {
  name = signal('');
  power = signal(0);

  newCharacter = output<Character>();

  characters = signal<Character[]>([]);

  addCharacter() {
    if (!this.name() || this.power() < 0) return;

    const newCharacter: Character = {
      id: Math.floor(Math.random() * 100),
      name: this.name(),
      power: this.power(),
    };

    this.newCharacter.emit(newCharacter);
    this.resetFields();
  }

  resetFields() {
    this.name.set('');
    this.power.set(0);
  }
}
