import { Routes } from '@angular/router';
import { TestRepairerComponent } from './test-repairer/test-repairer.component';
import { GarageSearch } from './garage-search/garage-search';
import { Garage } from './garage/garage';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: TestRepairerComponent,
  },
  {
    path: 'search',
    component: GarageSearch,
  },
  {
    path: 'garage',
    component: Garage,
  },
];
