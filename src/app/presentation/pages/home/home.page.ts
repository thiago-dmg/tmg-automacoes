import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_PROFILE } from '../../../infrastructure/data/site-profile.data';
import { HeroSceneComponent } from './components/hero-scene/hero-scene.component';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, HeroSceneComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.page.html',
  styleUrl: './home.page.css',
})
export class HomePage {
  readonly profile = SITE_PROFILE;
}
