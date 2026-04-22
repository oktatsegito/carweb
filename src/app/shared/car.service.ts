import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CarService {

  http = inject(HttpClient);
  url = 'http://localhost:8000/api/cars';


  getCars() {
    return this.http.get(this.url);
  }

  addCar(data: any) {
    return this.http.post(this.url, data);
  }
  
}
