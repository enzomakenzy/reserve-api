export class StartDateAfterCurrentDateError extends Error {
  constructor() {
    super("Start date must be after current date");
  }
}
