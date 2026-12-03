// Registro dos clientes (óticas). Cada projeto da Vercel escolhe o seu pela variável CLIENTE.
// O id é gravado na coluna "cliente" do banco, então nunca troque o id de um cliente que já tem cadastros.
import type { Otica } from "../tipos";
import { modelo } from "./modelo";

export const clientes: Record<string, Otica> = {
  modelo,
};
