import "server-only";
import { JWT } from "google-auth-library";
import { linhasParaVendas, type Venda } from "./vendas";

/**
 * Credencial da conta de serviço. Aceita:
 * - GOOGLE_SERVICE_ACCOUNT_JSON: o conteúdo do arquivo .json (ou ele em base64);
 * - ou GOOGLE_CLIENT_EMAIL + GOOGLE_PRIVATE_KEY (só o campo private_key do .json),
 *   útil quando o painel da Vercel não aceita colar texto com várias linhas.
 */
export function credencialGoogle(): { email: string; chave: string } | null {
  const bruto = process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim();
  if (bruto) {
    const texto = bruto.startsWith("{") ? bruto : Buffer.from(bruto, "base64").toString("utf8");
    const cred = JSON.parse(texto);
    return { email: cred.client_email, chave: normalizarChave(cred.private_key) };
  }
  const email = process.env.GOOGLE_CLIENT_EMAIL?.trim();
  const chave = process.env.GOOGLE_PRIVATE_KEY?.trim();
  if (email && chave) return { email, chave: normalizarChave(chave) };
  return null;
}

/**
 * Aceita a chave com quebras reais ou com "\\n" literais, e até a linha inteira do .json
 * colada ("private_key": "-----BEGIN ...", com aspas e vírgula): pega só o trecho da chave.
 */
export function normalizarChave(k: string): string {
  const t = k.replace(/\\n/g, "\n");
  const m = t.match(/-----BEGIN PRIVATE KEY-----[\s\S]*?-----END PRIVATE KEY-----/);
  return m ? m[0] + "\n" : t.trim();
}

export function planilhaConfigurada() {
  return Boolean(
    process.env.GOOGLE_SHEET_ID &&
      (process.env.GOOGLE_SERVICE_ACCOUNT_JSON || (process.env.GOOGLE_CLIENT_EMAIL && process.env.GOOGLE_PRIVATE_KEY)),
  );
}

/** Lê um intervalo de qualquer planilha compartilhada com a conta de serviço. */
export async function lerIntervalo(
  planilhaId: string,
  intervalo: string,
  render: "UNFORMATTED_VALUE" | "FORMATTED_VALUE" = "UNFORMATTED_VALUE",
): Promise<unknown[][]> {
  const cred = credencialGoogle();
  if (!cred) throw new Error("Conta de serviço do Google não configurada.");
  const jwt = new JWT({
    email: cred.email,
    key: cred.chave,
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });
  const { token } = await jwt.getAccessToken();
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${planilhaId}/values/${encodeURIComponent(intervalo)}?valueRenderOption=${render}&dateTimeRenderOption=SERIAL_NUMBER`;
  const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!r.ok) throw new Error(`Google Sheets ${r.status}: ${await r.text()}`);
  const json = (await r.json()) as { values?: unknown[][] };
  return json.values ?? [];
}

export async function lerVendasDaPlanilha(): Promise<Venda[]> {
  const id = process.env.GOOGLE_SHEET_ID!;
  const aba = process.env.GOOGLE_SHEET_TAB || "Vendas";
  return linhasParaVendas(await lerIntervalo(id, aba));
}
