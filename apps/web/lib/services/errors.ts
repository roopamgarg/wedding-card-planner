/** Vendor failures are normalized to typed service errors for controllers. */
export class ServiceError extends Error {
  constructor(
    public readonly service: string,
    message: string
  ) {
    super(message);
    this.name = "ServiceError";
  }
}

export class EmailDeliveryError extends ServiceError {
  constructor(message: string) {
    super("email", message);
    this.name = "EmailDeliveryError";
  }
}
