import { test } from "node:test";
import assert from "node:assert/strict";
import { chaveTelefone, gerarCodigo, lerData, normalizarTelefone } from "../nucleo/util.ts";
import { comprasQualificadas, linhasParaVendas } from "../nucleo/vendas.ts";

test("normaliza telefones brasileiros", () => {
  assert.equal(normalizarTelefone("(81) 99999-1234"), "5581999991234");
  assert.equal(normalizarTelefone("+55 81 99999-1234"), "5581999991234");
  assert.equal(normalizarTelefone("081 3333-1234"), "558133331234");
  assert.equal(normalizarTelefone("123"), null);
});

test("chave ignora o nono dígito", () => {
  assert.equal(chaveTelefone("81 99999-1234"), chaveTelefone("81 9999-1234"));
  assert.notEqual(chaveTelefone("81 99999-1234"), chaveTelefone("87 99999-1234"));
});

test("código do link usa o primeiro nome sem acento", () => {
  assert.match(gerarCodigo("Júlia Souza"), /^JULIA[A-Z2-9]{3}$/);
  assert.match(gerarCodigo(""), /^AMIGO[A-Z2-9]{3}$/);
});

test("lê datas da planilha", () => {
  assert.equal(lerData("25/12/2026")?.toISOString().slice(0, 10), "2026-12-25");
  assert.equal(lerData(46096)?.toISOString().slice(0, 10), "2026-03-15");
  assert.equal(lerData("abc"), null);
});

test("data da planilha mostra o mesmo dia no fuso de Brasília", () => {
  const br = (d: Date | null) => d?.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
  assert.equal(br(lerData(46359)), "03/12/2026");
  assert.equal(br(lerData("03/12/2026")), "03/12/2026");
  assert.equal(br(lerData("2026-12-03")), "03/12/2026");
});

test("acha o cabeçalho e as colunas da aba Vendas", () => {
  const v = linhasParaVendas([
    ["Vendas de dezembro"],
    ["Data", "Cliente", "WhatsApp", "Valor"],
    ["02/12/2026", "Ana", "(81) 98888-0000", 500],
    ["", "", "", ""],
    [46360, "Bia", "81977770000", 300],
  ]);
  assert.equal(v.length, 2);
  assert.equal(v[0].telefone, "(81) 98888-0000");
  assert.equal(v[0].data?.toISOString().slice(0, 10), "2026-12-02");
});

test("só conta compra depois do cadastro", () => {
  const leads = [
    { id: "1", telefone: "5581988880000", created_at: "2026-12-01T15:00:00Z", status: "cadastrado" },
    { id: "2", telefone: "5581977770000", created_at: "2026-12-10T15:00:00Z", status: "cadastrado" },
    { id: "3", telefone: "5581966660000", created_at: "2026-12-01T15:00:00Z", status: "comprou" },
    { id: "4", telefone: "5581955550000", created_at: "2026-12-03T22:19:00Z", status: "cadastrado" }, // cadastro às 19h19 de Brasília
  ];
  const vendas = [
    { telefone: "81955550000", data: lerData("03/12/2026") }, // venda no mesmo dia, sem hora → conta
    { telefone: "81 8888-0000", data: new Date("2026-12-02T00:00:00Z") }, // sem o 9, depois do cadastro → conta
    { telefone: "81977770000", data: new Date("2026-11-20T00:00:00Z") }, // antes do cadastro → não conta
    { telefone: "81966660000", data: null }, // já comprou → ignora
  ];
  const r = comprasQualificadas(leads, vendas);
  assert.deepEqual(r.map((x) => x.lead.id), ["1", "4"]);
});

test("resumo do mês da planilha de agendamentos", async () => {
  const { linhasParaResumo } = await import("../nucleo/resumo.ts");
  const linhas = linhasParaResumo([
    ["RESUMO DO MÊS", "RESULTADO", "REFERÊNCIA DO MERCADO (ÓTICAS)", "SITUAÇÃO"],
    ["Leads do mês (digite aqui)", "160"],
    ["Custo por lead (investimento ÷ leads)", "R$ 6,56", "Até R$ 10 por lead = bom", "BOM"],
    ["Taxa de agendamento (agend. ÷ leads)", "44%", "40% ou mais = ideal", "ÓTIMO"],
    ["Taxa de comparecimento", "51%", "Acima de 60% = bom", "ABAIXO DO IDEAL"],
    [],
    ["não lê depois da linha vazia", "1"],
  ]);
  assert.equal(linhas.length, 4);
  assert.equal(linhas[0].rotulo, "Leads do mês");
  assert.deepEqual(linhas.map((l) => l.situacao), [null, "bom", "otimo", "abaixo"]);
});

test("aba RESUMO DO MÊS da planilha da LTV", async () => {
  const { lerAbaResumo } = await import("../nucleo/resumo.ts");
  const r = lerAbaResumo([
    ["LTV COMPANY · Resumo"],
    [],
    ["MÊS DO RESUMO (escolha):", "dez./2026", "Troque o mês"],
    [],
    ["RESUMO DO MÊS", "RESULTADO", "REFERÊNCIA DO MERCADO (ÓTICAS)", "SITUAÇÃO"],
    ["Leads do mês", "160"],
    ["Custo por lead", "R$ 6,56", "Até R$ 10 = bom", "BOM"],
    [],
    ["MÊS", "LEADS", "INVESTIMENTO", "AGENDAMENTOS"],
    ["dez./2026", "160", "R$ 1.050,00", "71"],
    ["jan./2027", "", "R$ 0,00", "0"],
    ["TOTAL", "160", "R$ 1.050,00", "71"],
  ]);
  assert.equal(r.mes, "dez./2026");
  assert.equal(r.linhas.length, 2);
  assert.equal(r.linhas[1].situacao, "bom");
  assert.deepEqual(r.ano?.linhas.map((l) => l[0]), ["dez./2026"]);
  assert.equal(r.ano?.total?.[1], "160");
});
