import { Component, inject } from '@angular/core';
import { BookingService } from '../shared/booking.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import flatpickr from 'flatpickr';
import { Hungarian } from 'flatpickr/dist/l10n/hu.js';
import { Car } from '../interfaces/car';
import { CarService } from '../shared/car.service';

@Component({
  selector: 'app-bookingform',
  imports: [ReactiveFormsModule],
  templateUrl: './bookingform.component.html',
  styleUrl: './bookingform.component.scss',
})
export class BookingformComponent {
  bookingApi = inject(BookingService);
  carApi = inject(CarService);
  builder = inject(FormBuilder);

  cars: Car[] = [];
  bookingForm = this.builder.group({
    dateRange: [''],
    startDate: [''],
    endDate: [''],
    carId: [''],
    totalPrice: [0],
    userUID: ['']
  })

  ngOnInit() {
    // this.getBookings();
    this.getCars();
  }

  ngAfterViewInit() {
    flatpickr('#flatpickr', {
      mode: 'range',
      locale: Hungarian,
      dateFormat: "Y-m-d",
      onChange: (selectedDates) => {
        if(selectedDates.length === 2) {
          this.count(selectedDates[0], selectedDates[1]);
        }
        
      }
    });
  }

  getBookings() {
    this.bookingApi.getBookings().subscribe({
      next: (res: any) => {
        console.log(res);
        this.cars = res.data;
      },
      error: (err) => {
        console.log(err);
      }
    })    
  }

  getCars() {
    this.carApi.getCars().subscribe({
      next: (res: any) => {
        console.log(res);
        this.cars = res.data;
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  save() {
    const { dateRange, ...palyload } = this.bookingForm.value;
    console.log(palyload);

    this.bookingApi.addBooking(palyload).subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  count(start: Date, end: Date) {
    if(this.bookingForm.value.carId === '') {
      console.log('Nincs kiválasztva autó');
      return
    }
    const selectedCar = this.cars.find(car => car.id === Number(this.bookingForm.value.carId));
    console.log(selectedCar?.dailyPrice);

    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const totalPrice = diffDays * (selectedCar?.dailyPrice || 0)

    this.bookingForm.patchValue({
      startDate: start.toISOString().split('T')[0], // "YYYY-MM-DD" formátum
      endDate: end.toISOString().split('T')[0],
      totalPrice: totalPrice
    });

    console.log('Összesen:', totalPrice);
  }   

}
