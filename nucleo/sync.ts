import "server-only";
import { lerVendasDaPlanilha, planilhaConfigurada } from "./sheets";
import { processarVendas } from "./regras";

export async function sincronizarPlanilha() {
  if (!planilhaConfigurada()) throw new Error("Planilha de vendas ainda não configurada (GOOGLE_SHEET_ID e a chave da conta de serviço).");
  const vendas = await lerVendasDaPlanilha();
  return processarVendas(vendas);
}
