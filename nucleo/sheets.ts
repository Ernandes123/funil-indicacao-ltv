import "server-only";
import { JWT } from "google-auth-library";
import { linhasParaVendas, type Venda } from "./vendas";

export function planilhaConfigurada() {
  return Boolean(process.env.GOOGLE_SHEET_ID && process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
}

export async function lerVendasDaPlanilha(): Promise<Venda[]> {
  const id = process.env.GOOGLE_SHEET_ID!;
  const aba = process.env.GOOGLE_SHEET_TAB || "Vendas";
  const cred = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON!);
  const jwt = new JWT({
    email: cred.client_email,
    key: cred.private_key,
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });
  const { token } = await jwt.getAccessToken();
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${id}/values/${encodeURIComponent(aba)}?valueRenderOption=UNFORMATTED_VALUE&dateTimeRenderOption=SERIAL_NUMBER`;
  const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!r.ok) throw new Error(`Google Sheets ${r.status}: ${await r.text()}`);
  const json = (await r.json()) as { values?: unknown[][] };
  return linhasParaVendas(json.values ?? []);
}
