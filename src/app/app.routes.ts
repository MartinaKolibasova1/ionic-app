import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'tabs/streams',
    pathMatch: 'full',
  },
  {
    path: 'tabs',
    loadComponent: () => import('./tabs/tabs.component').then(m => m.TabsComponent),
    children: [
      {
        path: 'streams',
        children: [
          {
            path: '',
            loadComponent: () => import('./streams/streams.page').then(m => m.StreamsPage)
          },
        ]
      },
      {
        path: 'beeps',
        children: [
          {
            path: '',
            loadComponent: () => import('./beeps/beeps.page').then(m => m.BeepsPage)
          },
        ]
      },
      {
        path: 'search',
        loadComponent: () => import('./search/search.page').then(m => m.SearchPage)
      },
    ]
  }
];
