import { AfterViewInit, Component, ElementRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThemeService } from '../../core/theme.service';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  host: { style: 'display: contents' },
})
export class AboutComponent implements AfterViewInit {
  private readonly theme = inject(ThemeService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  ngAfterViewInit(): void {
    this.theme.init(this.host.nativeElement);
    this.theme.initWidgets();
    this.theme.refreshLightbox();
  }
}
