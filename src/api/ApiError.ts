import type { AxiosError } from "axios";

export interface ApiErrorPayload {
  status: string | null;
  detail: string;
}

export class ApiError extends Error {
  readonly payload: ApiErrorPayload;
  readonly statusCode: number | null;

  constructor(axiosError: AxiosError<unknown>) {
    const statusCode = axiosError.response?.status ?? null;
    const data = axiosError.response?.data;

    const responseData =
      typeof data === "object" && data !== null
        ? (data as Record<string, unknown>)
        : {};

    const status =
      typeof responseData.status === "string" ? responseData.status : null;

    let detail = "Não foi possível realizar a operação.";

    if (statusCode === null) {
      detail = "Não foi possível estabelecer comunicação com o servidor.";
    } else if (statusCode >= 500) {
      detail = "Ocorreu um erro interno no servidor.";
    } else if (
      typeof responseData.detail === "string" &&
      responseData.detail.trim()
    ) {
      detail = responseData.detail;
    }

    super(detail);

    this.name = "ApiError";
    this.statusCode = statusCode;

    this.payload = {
      status,
      detail,
    };

    Object.setPrototypeOf(this, ApiError.prototype);
  }

  get status(): string | null {
    return this.payload.status;
  }

  get detail(): string {
    return this.payload.detail;
  }
}
