import { ChangeDetectionStrategy, Component, ElementRef, inject, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { SiteFooterComponent } from './presentation/layout/site-footer/site-footer.component';
import { SiteHeaderComponent } from './presentation/layout/site-header/site-header.component';

interface RouteVisualState {
  readonly isHome: boolean;
  readonly activeNav: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteHeaderComponent, SiteFooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly router = inject(Router);
  private readonly mainRef = viewChild<ElementRef<HTMLElement>>('mainContent');

  readonly routeState = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => this.resolveVisualState(this.router.url)),
      startWith(this.resolveVisualState(this.router.url)),
    ),
    { initialValue: { isHome: true, activeNav: 'inicio' } },
  );

  focusMainContent(event: Event): void {
    event.preventDefault();
    this.mainRef()?.nativeElement.focus();
  }

  private resolveVisualState(url: string): RouteVisualState {
    const [pathPart, fragment] = url.split('#');
    const cleanPath = pathPart.split('?')[0] || '/';

    if (cleanPath === '/' || cleanPath === '') {
      if (fragment === 'o-que-eu-automatizo' || fragment === 'sobre-mim') {
        return { isHome: true, activeNav: fragment };
      }
      return { isHome: true, activeNav: 'inicio' };
    }

    if (cleanPath.startsWith('/projetos')) {
      return { isHome: false, activeNav: 'projetos' };
    }

    if (cleanPath.startsWith('/contato')) {
      return { isHome: false, activeNav: 'contato' };
    }

    return { isHome: false, activeNav: '' };
  }
}
