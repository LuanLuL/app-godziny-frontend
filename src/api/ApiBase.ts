import type { AxiosInstance, AxiosRequestConfig } from "axios";
import { api } from "./Api";
import { notify } from "../app/service/NotificationService";
import { ApiError } from "./ApiError";
import { clearApiCache, getCachedRequest, type CacheOptions } from "./ApiCache";

export type ApiCacheOptions = CacheOptions & {
  feedback?: ApiFeedbackOptions;
};

export type ApiFeedbackOptions = {
  successMessage?: string;
  errorMessage?: string;
  suppressOnStatusCode?: number[];
  suppressErrorSnackbar?: boolean;
  duration?: number;
};

export type ApiRequestOptions = AxiosRequestConfig & {
  feedback?: ApiFeedbackOptions;
};

export class ApiBase<SchemaType extends object> {
  protected readonly apiSufixo: string;
  protected readonly schema: SchemaType;
  private readonly client: AxiosInstance;

  constructor(apiSufixo: string, apiSch: SchemaType) {
    this.apiSufixo = apiSufixo;
    this.schema = apiSch;
    this.client = api;
  }

  /** Registra os erros da API no console */
  protected logErro(error: ApiError): void {
    console.error("[ApiBase] Erro na requisição", {
      status: error.status,
      statusCode: error.statusCode,
      detail: error.detail,
    });
  }

  /** Retorna uma cópia superficial do schema */
  getSchema(): SchemaType {
    return { ...this.schema };
  }

  /** Retorna a URL completa do recurso */
  getBaseUrl(): string {
    return `${this.getAbsolutUrl()}${this.apiSufixo}`;
  }

  /** Retorna a URL base do backend */
  getAbsolutUrl(): string {
    return this.client.defaults.baseURL ?? "";
  }

  /** Exibe notificações sem interferir no resultado da requisição */
  private showNotification(options: Parameters<typeof notify>[0]): void {
    try {
      notify(options);
    } catch {
      console.warn("Não foi possível exibir a notificação.");
    }
  }

  /** Processa o sucesso da requisição */
  protected processaSucesso(feedback?: ApiFeedbackOptions): void {
    if (!feedback?.successMessage) return;

    this.showNotification({
      type: "success",
      message: feedback.successMessage,
      duration: feedback.duration,
    });
  }

  /** Processa os erros da requisição */
  protected processaErro(error: ApiError, feedback?: ApiFeedbackOptions): void {
    const suppressOnStatus =
      error.statusCode !== null &&
      feedback?.suppressOnStatusCode?.includes(error.statusCode);

    if (feedback?.suppressErrorSnackbar || suppressOnStatus) {
      return;
    }

    this.showNotification({
      type: "error",
      message: feedback?.errorMessage ?? error.detail,
      duration: feedback?.duration,
    });
  }

  /** Centraliza as requisições HTTP */
  private async request<Output>(options: ApiRequestOptions): Promise<Output> {
    const { feedback, ...axiosConfig } = options;

    try {
      const response = await this.client.request<Output>(axiosConfig);

      const method = axiosConfig.method?.toUpperCase();

      if (method && ["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
        clearApiCache();
      }

      this.processaSucesso(feedback);

      return response.data;
    } catch (error) {
      if (error instanceof ApiError) {
        this.logErro(error);
        this.processaErro(error, feedback);
      }

      throw error;
    }
  }

  /** Requisição GET */
  async defaultGetRequest<Output, Params extends object = object>(
    url: string,
    params?: Params,
    options?: ApiRequestOptions,
  ): Promise<Output> {
    return this.request<Output>({
      ...options,
      method: "GET",
      url,
      params,
      paramsSerializer: options?.paramsSerializer ?? {
        indexes: null,
      },
    });
  }

  /** Realiza uma requisição GET com cache */
  async defaultGetCacheRequest<Output, Params extends object = object>(
    url: string,
    params?: Params,
    options?: ApiCacheOptions,
  ): Promise<Output> {
    const cacheKey = this.client.getUri({
      url,
      params,
      paramsSerializer: {
        indexes: null,
      },
    });

    return getCachedRequest<Output>(
      cacheKey,

      () =>
        this.defaultGetRequest<Output, Params>(url, params, {
          feedback: options?.feedback,
        }),

      options,
    );
  }

  /** Requisição POST */
  async defaultPostRequest<Output, Params extends object = object>(
    url: string,
    params: Params,
    options?: ApiRequestOptions,
  ): Promise<Output> {
    return this.request<Output>({
      ...options,
      method: "POST",
      url,
      data: params,
    });
  }

  /** Requisição PUT */
  async defaultPutRequest<Output, Params extends object = object>(
    url: string,
    params: Params,
    options?: ApiRequestOptions,
  ): Promise<Output> {
    return this.request<Output>({
      ...options,
      method: "PUT",
      url,
      data: params,
    });
  }

  /** Requisição PATCH */
  async defaultPatchRequest<Output, Params extends object = object>(
    url: string,
    params: Params,
    options?: ApiRequestOptions,
  ): Promise<Output> {
    return this.request<Output>({
      ...options,
      method: "PATCH",
      url,
      data: params,
    });
  }

  /** Requisição DELETE */
  async defaultDeleteRequest<Params extends object = object>(
    url: string,
    params?: Params,
    options?: ApiRequestOptions,
  ): Promise<void> {
    await this.request<void>({
      ...options,
      method: "DELETE",
      url,
      params,
    });
  }

  /** Lista os recursos */
  async list<Output, Params extends object = object>(
    params?: Params,
    options?: ApiRequestOptions,
  ): Promise<Output> {
    return this.defaultGetRequest<Output, Params>(
      this.getBaseUrl(),
      params,
      options,
    );
  }

  /** Recupera um recurso pelo identificador */
  async view<Output>(
    params: { id: number | string },
    options?: ApiRequestOptions,
  ): Promise<Output> {
    if (
      params?.id === undefined ||
      params.id === null ||
      String(params.id).trim() === ""
    ) {
      throw new Error("ID é obrigatório para view.");
    }

    const id = encodeURIComponent(String(params.id));

    return this.defaultGetRequest<Output>(
      `${this.getBaseUrl()}/${id}`,
      undefined,
      options,
    );
  }
}
