import { Component, inject } from '@angular/core';
import { CharacterList } from '../../components/dragonball/character-list/character-list';
import { DragonballCharacterAdd } from '../../components/dragonball/dragonball-character-add/dragonball-character-add';
import { DragonBallService } from '../../services/dragonball.service';

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  selector: 'app-dragonball-super-page.component',
  templateUrl: './dragonball-super-page.component.html',
  imports: [CharacterList, DragonballCharacterAdd],
})
export class DragonballSuperPageComponent {
  public dragonballService = inject(DragonBallService);
}
