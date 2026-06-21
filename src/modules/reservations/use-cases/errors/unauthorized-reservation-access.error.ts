export class UnauthorizedReservationAccessError extends Error {
  constructor() {
    super("You do not have permission to access or modify this reservation");
  }
}
