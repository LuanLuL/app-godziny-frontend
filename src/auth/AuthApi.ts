import { setToken } from "./AuthToken";
import { ApiBase } from "../api/ApiBase";
import authSch, { FormLoginPage, ILoginResponse } from "./AuthSch";
import { User } from "../modules/users/api/userSch";

class AuthApi extends ApiBase<typeof authSch> {
  constructor() {
    super("/auth", authSch);
  }

  login = async (doc: FormLoginPage): Promise<User> => {
    const response = await this.defaultPostRequest<
      ILoginResponse,
      FormLoginPage
    >(`${this.getBaseUrl()}/login`, doc, {
      feedback: { successMessage: "Sessão iniciada com sucesso" },
    });
    setToken(response.token);
    return response.usuario;
  };
}

export const authApi = new AuthApi();
