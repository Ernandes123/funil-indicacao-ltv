import { redirect } from "next/navigation";
import { otica } from "@/config/otica";
import { logado } from "@/nucleo/auth";
import { banco, Lead, modoDemo } from "@/nucleo/db";
import { planilhaConfigurada } from "@/nucleo/sheets";
import { voucherValido } from "@/nucleo/regras";
import { formatarData, formatarTelefone } from "@/nucleo/util";

export const dynamic = "force-dynamic";

function Kpi({ valor, rotulo }: { valor: string | number; rotulo: string }) {
  return (
    <div className="kpi">
      <b>{valor}</b>
      <span>{rotulo}</span>
    </div>
  );
}

export default async function Painel({ searchParams }: { searchParams: Promise<{ ok?: string; erro?: string }> }) {
  if (!(await logado())) redirect("/painel/login");
  const { ok, erro } = await searchParams;
  const db = banco();
  const [leads, vouchers] = await Promise.all([db.listarLeads(), db.listarVouchers()]);
  const porCodigo = new Map(leads.map((l) => [l.codigo, l]));
  const porId = new Map(leads.map((l) => [l.id, l]));

  const indicados = leads.filter((l) => l.indicado_por);
  const indicadosCompraram = indicados.filter((l) => l.status === "comprou");
  const conversao = indicados.length ? Math.round((indicadosCompraram.length / indicados.length) * 100) : 0;
  const agora = new Date();
  const ativos = vouchers.filter((v) => voucherValido(v, agora));
  const usados = vouchers.filter((v) => v.status === "usado");

  const ranking = [...porCodigo.values()]
    .map((l) => {
      const meus = indicados.filter((i) => i.indicado_por === l.codigo);
      return {
        lead: l,
        indicados: meus.length,
        compraram: meus.filter((i) => i.status === "comprou").length,
        vouchersAtivos: ativos.filter((v) => v.lead_id === l.id).length,
      };
    })
    .filter((r) => r.indicados > 0)
    .sort((a, b) => b.compraram - a.compraram || b.indicados - a.indicados)
    .slice(0, 50);

  const nome = (l?: Lead) => (l ? l.nome : "—");

  return (
    <main className="painel">
      <div className="barra">
        <div>
          <h1>Painel de indicações</h1>
          <span style={{ color: "#5b6670" }}>{otica.nome}</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <form method="post" action="/api/painel/acao">
            <input type="hidden" name="acao" value="sync" />
            <button className="mini prim">Ler planilha de vendas agora</button>
          </form>
          <form method="post" action="/api/painel/sair">
            <button className="mini">Sair</button>
          </form>
        </div>
      </div>

      {modoDemo && <div className="aviso">Modo demonstração: os dados não ficam salvos de forma permanente. Conecte o Supabase para usar de verdade.</div>}
      {!planilhaConfigurada() && <div className="aviso">A planilha de vendas ainda não está conectada. Enquanto isso, use “Marcar compra” na lista de indicações.</div>}
      {ok && <div className="sucesso">{ok}</div>}
      {erro && <div className="erro">{erro}</div>}

      <div className="kpis">
        <Kpi valor={leads.length} rotulo="Cadastros no total" />
        <Kpi valor={indicados.length} rotulo="Cadastros por indicação" />
        <Kpi valor={indicadosCompraram.length} rotulo="Indicados que compraram" />
        <Kpi valor={`${conversao}%`} rotulo="Conversão das indicações" />
        <Kpi valor={ativos.length} rotulo="Vouchers ativos" />
        <Kpi valor={usados.length} rotulo="Vouchers usados" />
      </div>

      <h2>Quem mais indica</h2>
      <div className="tabwrap">
        <table className="tab">
          <thead>
            <tr><th>Cliente</th><th>WhatsApp</th><th>Código</th><th>Indicou</th><th>Compraram</th><th>Vouchers ativos</th></tr>
          </thead>
          <tbody>
            {ranking.length === 0 && <tr><td colSpan={6}>Ninguém indicou ainda.</td></tr>}
            {ranking.map((r) => (
              <tr key={r.lead.id}>
                <td>{r.lead.nome}</td>
                <td>{formatarTelefone(r.lead.telefone)}</td>
                <td>{r.lead.codigo}</td>
                <td>{r.indicados}</td>
                <td><b>{r.compraram}</b></td>
                <td>{r.vouchersAtivos}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Vouchers ({otica.recompensa.percentual}% na próxima compra)</h2>
      <div className="tabwrap">
        <table className="tab">
          <thead>
            <tr><th>Código</th><th>Quem ganha</th><th>WhatsApp</th><th>Indicado que comprou</th><th>Válido até</th><th>Situação</th><th>Ações</th></tr>
          </thead>
          <tbody>
            {vouchers.length === 0 && <tr><td colSpan={7}>Nenhum voucher ainda.</td></tr>}
            {vouchers.map((v) => {
              const dono = porId.get(v.lead_id);
              const vencido = v.status === "ativo" && new Date(v.expira_em) <= agora;
              return (
                <tr key={v.id}>
                  <td><b>{v.codigo}</b></td>
                  <td>{nome(dono)}</td>
                  <td>{dono ? formatarTelefone(dono.telefone) : "—"}</td>
                  <td>{nome(porId.get(v.indicado_lead_id))}</td>
                  <td>{formatarData(v.expira_em)}</td>
                  <td>
                    {v.status === "usado" ? <span className="tag off">Usado em {formatarData(v.usado_em)}</span> : vencido ? <span className="tag off">Vencido</span> : <span className="tag ok">Ativo</span>}{" "}
                    {v.notificado_em ? <span className="tag ok">Avisado</span> : <span className="tag esp">Não avisado</span>}
                  </td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <a className="mini" href={`/api/painel/avisar?id=${v.id}`} target="_blank">Avisar no WhatsApp</a>{" "}
                    {v.status === "ativo" && !vencido && (
                      <form method="post" action="/api/painel/acao" style={{ display: "inline" }}>
                        <input type="hidden" name="acao" value="usado" />
                        <input type="hidden" name="id" value={v.id} />
                        <button className="mini">Marcar usado</button>
                      </form>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h2>Indicações</h2>
      <div className="tabwrap">
        <table className="tab">
          <thead>
            <tr><th>Cadastro</th><th>Indicado</th><th>WhatsApp</th><th>Loja</th><th>Indicado por</th><th>Situação</th><th></th></tr>
          </thead>
          <tbody>
            {indicados.length === 0 && <tr><td colSpan={7}>Nenhuma indicação ainda.</td></tr>}
            {indicados.map((l) => (
              <tr key={l.id}>
                <td>{formatarData(l.created_at)}</td>
                <td>{l.nome}</td>
                <td>{formatarTelefone(l.telefone)}</td>
                <td>{l.loja ?? "—"}</td>
                <td>{nome(porCodigo.get(l.indicado_por!))}</td>
                <td>{l.status === "comprou" ? <span className="tag ok">Comprou em {formatarData(l.comprou_em)}</span> : <span className="tag esp">Aguardando compra</span>}</td>
                <td>
                  {l.status !== "comprou" && (
                    <form method="post" action="/api/painel/acao">
                      <input type="hidden" name="acao" value="compra" />
                      <input type="hidden" name="id" value={l.id} />
                      <button className="mini">Marcar compra</button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Todos os cadastros</h2>
      <div className="tabwrap">
        <table className="tab">
          <thead>
            <tr><th>Data</th><th>Nome</th><th>WhatsApp</th><th>Loja</th><th>Origem</th><th>Campanha</th><th>Situação</th></tr>
          </thead>
          <tbody>
            {leads.slice(0, 300).map((l) => (
              <tr key={l.id}>
                <td>{formatarData(l.created_at)}</td>
                <td>{l.nome}</td>
                <td>{formatarTelefone(l.telefone)}</td>
                <td>{l.loja ?? "—"}</td>
                <td>{l.origem === "indicacao" ? "Indicação" : "Anúncio"}</td>
                <td>{l.rastreio?.utm_campaign ?? "—"}</td>
                <td>{l.status === "comprou" ? <span className="tag ok">Comprou</span> : <span className="tag esp">Cadastrado</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
