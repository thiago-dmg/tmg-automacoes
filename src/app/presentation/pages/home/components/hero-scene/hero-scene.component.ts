import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TmgLogoComponent } from '../../../../shared/tmg-logo/tmg-logo.component';

@Component({
  selector: 'app-hero-scene',
  imports: [TmgLogoComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-scene.component.html',
  styleUrl: './hero-scene.component.css',
})
export class HeroSceneComponent {}
