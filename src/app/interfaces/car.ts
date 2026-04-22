import { Booking } from "./booking";

export interface Car {
    id: number;
    brand: string;
    model: string;
    licensePlate: number;
    year: number;
    dailyPrice: number;
    bookings: Booking[]
}