import { Component, inject } from '@angular/core';
import { BookingService } from '../shared/booking.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import flatpickr from 'flatpickr';
import { Hungarian } from 'flatpickr/dist/l10n/hu.js';

@Component({
  selector: 'app-bookingform',
  imports: [ReactiveFormsModule],
  templateUrl: './bookingform.component.html',
  styleUrl: './bookingform.component.scss',
})
export class BookingformComponent {
  bookingApi = inject(BookingService);
  builder = inject(FormBuilder);

  cars: any;
  bookingForm = this.builder.group({
    dateRange: [''],
    startDate: [''],
    endDate: [''],
    carId: [''],
    totalPrice: [0],
    userUID: ['']
  })

  ngOnInit() {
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

  save() {
    const { dateRange, ...palyload } = this.bookingForm.value;
    console.log(palyload);
  }

  count(start: Date, end: Date) {
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));      

    this.bookingForm.patchValue({
      startDate: start.toISOString().split('T')[0], // "YYYY-MM-DD" formátum
      endDate: end.toISOString().split('T')[0],
      totalPrice: diffDays
    });

    console.log('Számolt napok:', diffDays);
  }
   

}
