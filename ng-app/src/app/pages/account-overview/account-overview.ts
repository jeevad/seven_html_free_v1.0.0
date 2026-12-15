import { AfterViewInit, Component, ElementRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThemeService } from '../../core/theme.service';

@Component({
  selector: 'app-account-overview',
  imports: [RouterLink],
  templateUrl: './account-overview.html',
  host: { style: 'display: contents' },
})
export class AccountOverviewComponent implements AfterViewInit {
  private readonly theme = inject(ThemeService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  ngAfterViewInit(): void {
    this.theme.init(this.host.nativeElement);
    this.theme.initWidgets();
  }
}
