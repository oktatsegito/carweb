import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CarService } from '../shared/car.service';

@Component({
  selector: 'app-carform',
  imports: [ReactiveFormsModule],
  templateUrl: './carform.component.html',
  styleUrl: './carform.component.scss',
})
export class CarformComponent {
  
  builder = inject(FormBuilder)
  api = inject(CarService)
  
  carForm = this.builder.group({
    brand: [''],
    model: [''],
    licensePlate: [''],
    year: [''],
    dailyPrice: ['']
  })

  save() {
    console.log('Mentés...')
    this.api.addCar(this.carForm.value).subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

}
