import { otica } from "@/config/otica";
import { modoDemo } from "@/nucleo/db";

export default async function Login({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const { erro } = await searchParams;
  return (
    <main className="container" style={{ maxWidth: 380, padding: "80px 20px" }}>
      <div className="cartao">
        <h2>Painel de indicações</h2>
        <p className="leve">{otica.nome}</p>
        <form className="lead" method="post" action="/api/painel/login">
          <label>
            Senha
            <input name="senha" type="password" required autoFocus />
          </label>
          {erro && <div className="erro">Senha incorreta.</div>}
          {modoDemo && <div className="aviso">Modo demonstração: a senha é demo123.</div>}
          <button className="botao">Entrar</button>
        </form>
      </div>
    </main>
  );
}
