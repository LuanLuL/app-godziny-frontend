import { User } from "../modules/users/api/userSch";
import { validarEmail } from "../shared/libs/validaEmail";
import { ISchema } from "../ui/sysComponents/sysForm/SysForm";

export interface FormLoginPage {
  email: string;
  senha: string;
}

const AuthSch = {
  email: {
    type: String,
    label: "E-mail",
    placeholder: "Digite seu e-mail",
    optional: false,
    validationFunction: (value) => {
      return validarEmail(value.trim()) ? undefined : "E-mail inválido";
    },
  },
  senha: {
    type: String,
    label: "Senha",
    placeholder: "Digite sua senha",
    optional: false,
    validationFunction: (value) => {
      return value.length >= 6
        ? undefined
        : "A senha deve ter tamanho mínimo de 6 caracteres";
    },
  },
} satisfies ISchema<FormLoginPage>;

export interface ILoginResponse {
  token: string;
  usuario: User;
}

export default AuthSch;
