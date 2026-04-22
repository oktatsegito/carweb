import { Component, inject } from '@angular/core';
import { BookingService } from '../shared/booking.service';
import { Booking } from '../interfaces/booking';

@Component({
  selector: 'app-bookinglist',
  imports: [],
  templateUrl: './bookinglist.component.html',
  styleUrl: './bookinglist.component.scss',
})
export class BookinglistComponent {
  api = inject(BookingService)

  bookingList: Booking[] = []

  ngOnInit() {
    this.getBookings();
  }

  getBookings() {
    this.api.getBookings().subscribe({
      next: (res: any) => {
        console.log(res);
        this.bookingList = res.data;
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
}
