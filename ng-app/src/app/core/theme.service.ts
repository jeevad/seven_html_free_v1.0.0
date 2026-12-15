import { Injectable } from '@angular/core';

/**
 * Bridges the Seven theme's global (non-module) JavaScript with Angular's
 * component lifecycle. The theme scripts normally initialise themselves on
 * DOMContentLoaded, which is too early for Angular-rendered markup, so each
 * component calls init() with its own host element once its view exists.
 *
 * Initialisation is scoped to that element so re-running it on route changes
 * never attaches duplicate handlers to the persistent layout.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private seq = 0;
  private globalsReady = false;

  private readonly components: [string, string][] = [
    ['KTMenu', '[data-kt-menu="true"]'],
    ['KTDrawer', '[data-kt-drawer="true"]'],
    ['KTSticky', '[data-kt-sticky="true"]'],
    ['KTScroll', '[data-kt-scroll="true"]'],
    ['KTSwapper', '[data-kt-swapper="true"]'],
    ['KTToggle', '[data-kt-toggle]'],
    ['KTScrolltop', '[data-kt-scrolltop="true"]'],
  ];

  init(root: HTMLElement): void {
    const w = window as any;
    const id = `ng${++this.seq}`;
    root.setAttribute('data-kt-root', id);
    const scope = `[data-kt-root="${id}"] `;

    this.initGlobals(w);

    for (const [name, selector] of this.components) {
      w[name]?.createInstances(scope + selector);
    }

    root.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => w.KTApp.initBootstrapTooltip(el, {}));
    root.querySelectorAll('[data-bs-toggle="popover"]').forEach((el) => w.KTApp.initBootstrapPopover(el, {}));

    root.querySelectorAll('[data-kt-buttons="true"]').forEach((group) => {
      const selector = group.getAttribute('data-kt-buttons-target') || '.btn';
      w.KTUtil.on(group, selector, 'click', function (this: HTMLElement) {
        group.querySelectorAll(selector + '.active').forEach((b) => b.classList.remove('active'));
        this.classList.add('active');
      });
    });

    root.querySelectorAll('[data-control="select2"], [data-kt-select2="true"]').forEach((el) => {
      const options: any = { dir: document.body.getAttribute('direction') };
      if (el.getAttribute('data-hide-search') === 'true') {
        options.minimumResultsForSearch = Infinity;
      }
      w.$(el).select2(options);
    });

    root.querySelectorAll('[data-kt-autosize="true"]').forEach((el) => w.autosize(el));

    w.KTApp.initCountUp();
  }

  /** Per-page widgets (charts, calendar, follow button...) from assets/js/custom/widgets.js. */
  initWidgets(): void {
    (window as any).KTWidgets?.init();
  }

  /** Re-scan lightbox links (used by the About and FAQ pages). */
  refreshLightbox(): void {
    (window as any).refreshFsLightbox?.();
  }

  private initGlobals(w: any): void {
    if (this.globalsReady) {
      return;
    }
    this.globalsReady = true;
    w.KTApp.initPageLoader();
    w.KTApp.initCheck(); // delegated handler on <body>, must only be registered once
    w.KTApp.initSmoothScroll();
    window.addEventListener('scroll', () => w.KTApp.initCountUp());
  }
}
