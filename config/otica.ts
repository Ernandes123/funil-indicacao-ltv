// ============================================================
// Configuração da ótica ativa neste projeto.
// Um projeto da Vercel por ótica; a variável de ambiente CLIENTE diz qual
// arquivo de config/clientes/ usar (padrão: "modelo").
// ============================================================
import { clientes } from "./clientes";
import type { Otica } from "./tipos";

export const clienteId = (process.env.CLIENTE || "modelo").trim().toLowerCase();

const escolhida = clientes[clienteId];
if (!escolhida) {
  throw new Error(`CLIENTE="${clienteId}" não existe em config/clientes/index.ts. Disponíveis: ${Object.keys(clientes).join(", ")}`);
}

export const otica: Otica = escolhida;
export type { Otica };
