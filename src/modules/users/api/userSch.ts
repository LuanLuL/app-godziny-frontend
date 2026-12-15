import { RecursosEnum } from "../Enuns/RecursosEnum";

export interface User {
  matricula: number;
  curso: null;
  nome: string;
  email: string;
  tipo: RecursosEnum;
  createdAt: Date;
}
