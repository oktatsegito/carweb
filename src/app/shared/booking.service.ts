import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BookingService {

  http = inject(HttpClient);
  url = 'http://localhost:8000/api/cars';  


  getBookings() {
    return this.http.get(this.url);
  }
}
