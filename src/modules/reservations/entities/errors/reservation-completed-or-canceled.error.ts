export class ReservationCompletedOrCanceled extends Error {
  constructor() {
    super("Reservation already been completed or canceled");
  }
}
