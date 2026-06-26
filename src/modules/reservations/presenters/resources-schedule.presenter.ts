import { Reservation } from "../entities/reservation";

export class ResourcesSchedulePresenter {
  static toHTTP(reservation: Reservation) {
    return {
      start: reservation.startDate,
      end: reservation.endDate
    };
  }
}
