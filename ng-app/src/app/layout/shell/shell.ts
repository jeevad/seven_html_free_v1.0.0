import { AfterViewInit, Component, ElementRef, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from '../../core/theme.service';
import { AsideComponent } from '../aside/aside';
import { FooterComponent } from '../footer/footer';
import { HeaderComponent } from '../header/header';
import { OverlaysComponent } from '../overlays/overlays';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, AsideComponent, HeaderComponent, FooterComponent, OverlaysComponent],
  template: `
    <div class="d-flex flex-column flex-root">
      <div class="page d-flex flex-row flex-column-fluid">
        <app-aside />
        <div class="wrapper d-flex flex-column flex-row-fluid" id="kt_wrapper">
          <app-header />
          <router-outlet />
          <app-footer />
        </div>
      </div>
    </div>
    <app-overlays />
  `,
  host: { style: 'display: contents' },
})
export class ShellComponent implements AfterViewInit {
  private readonly theme = inject(ThemeService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  ngAfterViewInit(): void {
    // Initialise each persistent layout part (not the routed page, which initialises itself).
    // Done here, once all parts exist, because e.g. the aside drawer looks up the toggle in the header.
    const w = window as any;
    this.host.nativeElement
      .querySelectorAll<HTMLElement>('app-aside, app-header, app-footer, app-overlays')
      .forEach((el) => this.theme.init(el));
    w.KTLayoutHeader?.init();
    w.KTLayoutSearch?.init();
  }
}
