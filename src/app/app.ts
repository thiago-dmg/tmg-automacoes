import { ChangeDetectionStrategy, Component, ElementRef, inject, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, startWith, tap } from 'rxjs';
import { PageSeoMetadata, SeoService } from './application/seo.service';
import { SiteFooterComponent } from './presentation/layout/site-footer/site-footer.component';
import { SiteHeaderComponent } from './presentation/layout/site-header/site-header.component';
import { DemoChatComponent } from './presentation/shared/demo-chat/demo-chat.component';

interface RouteVisualState {
  readonly isHome: boolean;
  readonly activeNav: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteHeaderComponent, SiteFooterComponent, DemoChatComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly mainRef = viewChild<ElementRef<HTMLElement>>('mainContent');

  readonly routeState = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      startWith(null),
      tap(() => this.syncSeoMetadata()),
      map(() => this.resolveVisualState(this.router.url)),
    ),
    { initialValue: { isHome: true, activeNav: 'inicio' } },
  );

  focusMainContent(event: Event): void {
    event.preventDefault();
    this.mainRef()?.nativeElement.focus();
  }

  private syncSeoMetadata(): void {
    let route = this.activatedRoute;
    while (route.firstChild) {
      route = route.firstChild;
    }
    const seo = route.snapshot.data['seo'] as PageSeoMetadata | undefined;
    if (seo) {
      this.seo.update(seo);
    }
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
