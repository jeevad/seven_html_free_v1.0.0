import { AfterViewInit, Component, ElementRef, inject } from '@angular/core';
import { ThemeService } from '../../core/theme.service';

@Component({
  selector: 'app-invoice',
  templateUrl: './invoice.html',
  host: { style: 'display: contents' },
})
export class InvoiceComponent implements AfterViewInit {
  private readonly theme = inject(ThemeService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  ngAfterViewInit(): void {
    this.theme.init(this.host.nativeElement);
    this.theme.initWidgets();
  }
}
