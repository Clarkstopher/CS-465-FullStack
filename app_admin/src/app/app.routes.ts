//import { Routes } from '@angular/router';

import { Routes } from '@angular/router';
import { AddTrip } from './add-trip/add-trip';
import { TripListing } from './trip-listing/trip-listing';
import { EditTrip } from './edit-trip/edit-trip';
import { LoginComponent } from './login/login';

//export const routes: Routes = [
    //{ path: 'add-trip', component: AddTrip },
    //{ path: '', component: TripListing, pathMatch: 'full' }
//];
export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./trip-listing/trip-listing').then(m => m.TripListing)
  },
  {
    path: 'add-trip',
    loadComponent: () =>
      import('./add-trip/add-trip').then(m => m.AddTrip)
  },
  {
    path: 'edit-trip',
    loadComponent: () =>
      import('./edit-trip/edit-trip').then(m => m.EditTrip)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./login/login').then(m => m.LoginComponent)
  },
  { path: '', component: TripListing, pathMatch: 'full' }
];