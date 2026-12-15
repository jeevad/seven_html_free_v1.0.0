import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  host: { style: 'display: contents' },
})
export class HeaderComponent {
  /** Page title shown in the header, taken from the active route's `title`. */
  readonly title = signal('');

  constructor() {
    const router = inject(Router);
    router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      let route = router.routerState.snapshot.root;
      while (route.firstChild) {
        route = route.firstChild;
      }
      this.title.set(typeof route.routeConfig?.title === 'string' ? route.routeConfig.title : '');
    });
  }
}
