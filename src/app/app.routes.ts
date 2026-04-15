import { Routes } from '@angular/router';
import { CarlistComponent } from './carlist/carlist.component';
import { BookingformComponent } from './bookingform/bookingform.component';
import { CarformComponent } from './carform/carform.component';
import { BookinglistComponent } from './bookinglist/bookinglist.component';

export const routes: Routes = [
  { path: '', component: CarlistComponent },
  { path: 'carlist', component: CarlistComponent },
  { path: 'carform', component: CarformComponent },
  { path: 'bookinglist', component: BookinglistComponent },
  { path: 'bookingform', component: BookingformComponent },

];
