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

export type WhatsAppErrorCode =
  | "token_expired"
  | "rate_limited"
  | "unregistered_recipient"
  | "unknown";

export class WhatsAppDeliveryError extends ServiceError {
  constructor(
    message: string,
    public readonly code: WhatsAppErrorCode = "unknown"
  ) {
    super("whatsapp", message);
    this.name = "WhatsAppDeliveryError";
  }
}
