import { Component } from '@angular/core';

@Component({
  selector: 'app-overlays',
  templateUrl: './overlays.html',
  host: { style: 'display: contents' },
})
export class OverlaysComponent {}
