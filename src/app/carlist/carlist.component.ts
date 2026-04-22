import { Component, inject } from '@angular/core';
import { Car } from '../interfaces/car';
import { CarService } from '../shared/car.service';

@Component({
  selector: 'app-carlist',
  imports: [],
  templateUrl: './carlist.component.html',
  styleUrl: './carlist.component.scss',
})
export class CarlistComponent {

  api = inject(CarService)
  carList: Car[] = []

  ngOnInit() {
    this.getCars()
  }

  getCars() {
    this.api.getCars().subscribe({
      next: (res: any) => {
        console.log(res);
        this.carList = res.data;
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
}
