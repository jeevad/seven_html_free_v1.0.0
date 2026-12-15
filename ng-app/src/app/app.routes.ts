import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', title: 'Dashboard', loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.DashboardComponent) },
      { path: 'account/overview', title: 'Profile Overview', loadComponent: () => import('./pages/account-overview/account-overview').then((m) => m.AccountOverviewComponent) },
      { path: 'general/about', title: 'About Us', loadComponent: () => import('./pages/about/about').then((m) => m.AboutComponent) },
      { path: 'general/faq', title: 'FAQ', loadComponent: () => import('./pages/faq/faq').then((m) => m.FaqComponent) },
      { path: 'general/invoice', title: 'Invoice', loadComponent: () => import('./pages/invoice/invoice').then((m) => m.InvoiceComponent) },
    ],
  },
  { path: '**', redirectTo: '' },
];
