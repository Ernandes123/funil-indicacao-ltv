import "server-only";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { promises as fs } from "fs";
import path from "path";

export type Lead = {
  id: string;
  created_at: string;
  nome: string;
  telefone: string;
  email: string | null;
  loja: string | null;
  codigo: string;
  indicado_por: string | null;
  origem: "anuncio" | "indicacao";
  status: "cadastrado" | "comprou";
  comprou_em: string | null;
  aceite_lgpd: boolean;
  rastreio: Record<string, string>;
};

export type Voucher = {
  id: string;
  created_at: string;
  codigo: string;
  lead_id: string;
  indicado_lead_id: string;
  percentual: number;
  expira_em: string;
  status: "ativo" | "usado";
  usado_em: string | null;
  notificado_em: string | null;
};

export type NovoLead = Omit<Lead, "id" | "created_at" | "status" | "comprou_em">;
export type NovoVoucher = Omit<Voucher, "id" | "created_at" | "status" | "usado_em" | "notificado_em">;

export interface Banco {
  leadPorTelefone(tel: string): Promise<Lead | null>;
  leadPorCodigo(codigo: string): Promise<Lead | null>;
  criarLead(l: NovoLead): Promise<Lead>;
  atualizarLead(id: string, patch: Partial<Lead>): Promise<void>;
  listarLeads(): Promise<Lead[]>;
  criarVoucher(v: NovoVoucher): Promise<Voucher>;
  atualizarVoucher(id: string, patch: Partial<Voucher>): Promise<void>;
  listarVouchers(): Promise<Voucher[]>;
}

// ---------- Supabase (produção) ----------
class BancoSupabase implements Banco {
  constructor(private sb: SupabaseClient) {}
  private ok<T>(r: { data: T; error: unknown }): T {
    if (r.error) throw new Error(String((r.error as { message?: string }).message ?? r.error));
    return r.data;
  }
  async leadPorTelefone(tel: string) {
    return this.ok(await this.sb.from("leads").select("*").eq("telefone", tel).maybeSingle()) as Lead | null;
  }
  async leadPorCodigo(codigo: string) {
    return this.ok(await this.sb.from("leads").select("*").eq("codigo", codigo).maybeSingle()) as Lead | null;
  }
  async criarLead(l: NovoLead) {
    return this.ok(await this.sb.from("leads").insert(l).select("*").single()) as Lead;
  }
  async atualizarLead(id: string, patch: Partial<Lead>) {
    this.ok(await this.sb.from("leads").update(patch).eq("id", id));
  }
  async listarLeads() {
    const todos: Lead[] = [];
    for (let de = 0; ; de += 1000) {
      const pag = this.ok(
        await this.sb.from("leads").select("*").order("created_at", { ascending: false }).range(de, de + 999),
      ) as Lead[];
      todos.push(...pag);
      if (pag.length < 1000) return todos;
    }
  }
  async criarVoucher(v: NovoVoucher) {
    return this.ok(await this.sb.from("vouchers").insert(v).select("*").single()) as Voucher;
  }
  async atualizarVoucher(id: string, patch: Partial<Voucher>) {
    this.ok(await this.sb.from("vouchers").update(patch).eq("id", id));
  }
  async listarVouchers() {
    return this.ok(await this.sb.from("vouchers").select("*").order("created_at", { ascending: false })) as Voucher[];
  }
}

// ---------- Arquivo local (modo demonstração / testes) ----------
type Dados = { leads: Lead[]; vouchers: Voucher[] };
class BancoArquivo implements Banco {
  constructor(private arquivo: string) {}
  private async ler(): Promise<Dados> {
    try {
      return JSON.parse(await fs.readFile(this.arquivo, "utf8"));
    } catch {
      return { leads: [], vouchers: [] };
    }
  }
  private async gravar(d: Dados) {
    await fs.mkdir(path.dirname(this.arquivo), { recursive: true });
    await fs.writeFile(this.arquivo, JSON.stringify(d, null, 2));
  }
  async leadPorTelefone(tel: string) {
    return (await this.ler()).leads.find((l) => l.telefone === tel) ?? null;
  }
  async leadPorCodigo(codigo: string) {
    return (await this.ler()).leads.find((l) => l.codigo === codigo) ?? null;
  }
  async criarLead(l: NovoLead) {
    const d = await this.ler();
    if (d.leads.some((x) => x.telefone === l.telefone || x.codigo === l.codigo)) throw new Error("duplicado");
    const novo: Lead = { ...l, id: crypto.randomUUID(), created_at: new Date().toISOString(), status: "cadastrado", comprou_em: null };
    d.leads.unshift(novo);
    await this.gravar(d);
    return novo;
  }
  async atualizarLead(id: string, patch: Partial<Lead>) {
    const d = await this.ler();
    d.leads = d.leads.map((l) => (l.id === id ? { ...l, ...patch } : l));
    await this.gravar(d);
  }
  async listarLeads() {
    return (await this.ler()).leads;
  }
  async criarVoucher(v: NovoVoucher) {
    const d = await this.ler();
    if (d.vouchers.some((x) => x.indicado_lead_id === v.indicado_lead_id)) throw new Error("duplicado");
    const novo: Voucher = { ...v, id: crypto.randomUUID(), created_at: new Date().toISOString(), status: "ativo", usado_em: null, notificado_em: null };
    d.vouchers.unshift(novo);
    await this.gravar(d);
    return novo;
  }
  async atualizarVoucher(id: string, patch: Partial<Voucher>) {
    const d = await this.ler();
    d.vouchers = d.vouchers.map((v) => (v.id === id ? { ...v, ...patch } : v));
    await this.gravar(d);
  }
  async listarVouchers() {
    return (await this.ler()).vouchers;
  }
}

export const modoDemo = !process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY;

let instancia: Banco | null = null;
export function banco(): Banco {
  if (instancia) return instancia;
  instancia = modoDemo
    ? new BancoArquivo(process.env.DEMO_DATA_FILE || path.join(process.env.VERCEL ? "/tmp" : process.cwd(), ".dados", "demo.json"))
    : new BancoSupabase(
        createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } }),
      );
  return instancia;
}
