export class EndDateAfterStartDateError extends Error {
  constructor() {
    super("End date must be after start date");
  }
}
