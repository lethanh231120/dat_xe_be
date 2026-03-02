export enum TripRouteTypeEnum {
  ONE_WAY_TRIP = 1, // CHUYẾN 1 CHIỀU
  TWO_WAY_TRIP = 2, // CHUYẾN 2 CHIỀU
}

export enum FrequencyType {
  DAILY_OPTION = 1, // HẰNG NGÀY
  BY_DAY_OPTION = 2, // THEO NGÀY
}

export enum RouteType {
  ONE_WAY = 1, // 1 CHIỀU
  TWO_WAY = 2, // 2 CHIỀU
}

export enum StatusTrip {
  NO_ACTIVE = 0, // CHƯA HOẠT ĐỘNG
  ACTIVE = 1, // HOẠT ĐỘNG
  CLOSED = 2, // DỪNG HOẠT ĐỘNG
  SUCCESS = 3, // HOÀN THÀNH
}

export enum PaymentMethod {
  CASH = 0, // TIỀN MẶT
  WALLET = 1, // VÍ ĐIỆN TỬ
  BANK = 2, // NGÂN HÀNG
}
export enum PaymentStatus {
  UNPAID = 0, // CHƯA THANH TOÁN
  PAID = 1, // ĐÃ THANH TOÁN
}

export enum TicketStatus {
  CANCELLED = 2, // ĐÃ HỦY
  SUCCESS = 1, // THÀNH CÔNG
  PENDING = 3, // CHỜ DUYỆT
}
