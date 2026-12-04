import { otica } from "@/config/otica";
import { Rodape, Topo } from "@/components/Secoes";

export default function Regulamento() {
  const r = otica.recompensa;
  return (
    <>
      <Topo cta={false} />
      <main className="container estreito" style={{ padding: "40px 20px" }}>
        <h1>Regulamento do programa de indicação</h1>
        <ol>
          <li>Ao se cadastrar, o cliente recebe um link de indicação pessoal e intransferível.</li>
          <li>Quem se cadastrar por esse link tem direito à condição: {otica.ofertaIndicado.titulo}, sujeita à disponibilidade de estoque.</li>
          <li>O cliente que indicou ganha {r.descricao} para cada indicado que efetuar uma compra em uma das lojas.</li>
          <li>Não há limite de indicações. Cada compra de um indicado gera um voucher.</li>
          <li>O voucher vale por {r.validadeDias} dias a partir da compra do indicado e não é cumulativo com outras promoções.</li>
          <li>Não vale indicar a si mesmo. Cada telefone só pode ser cadastrado uma vez, e vale o primeiro link usado.</li>
          <li>A compra do indicado deve ocorrer depois do cadastro pelo link.</li>
          <li>A {otica.nome} pode alterar ou encerrar o programa a qualquer momento, mantendo os vouchers já emitidos.</li>
        </ol>
        <p style={{ color: "#5b6670" }}>Revise este texto com a ótica antes de publicar.</p>
      </main>
      <Rodape />
    </>
  );
}
