import Link from "next/link";
import { APPS, DEV_NAME } from "../../../libs/apps";

const APP = APPS.numeroFacil;

export default function NumeroFacilPage() {
  return (
    <main>
      <header className="container nav">
        <Link href="/" className="logo">
          {DEV_NAME}
          <span>.</span>
        </Link>
        <Link href="/" className="btn secondary">
          ← Voltar
        </Link>
      </header>

      <section
        className="container hero"
        style={{ gridTemplateColumns: "1fr" }}
      >
        <div>
          <div className="eyebrow">Aplicativo</div>
          <h1>{APP.name}</h1>
          <p className="lead">
            Gere, organize e compartilhe seus jogos da Lotofácil, Mega-Sena,
            Quina e Lotomania. Tudo funciona no seu aparelho.
          </p>
          <div className="actions">
            <span className="badge">Versão 1.0.0</span>
            <span className="badge">Android</span>
          </div>
          <div className="notice">
            O app gera combinações de números e não aumenta as chances de
            ganhar. Todo sorteio é aleatório. O app não vende apostas nem tem
            relação com a Caixa Econômica Federal.
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid">
            <article className="card">
              <div className="icon">🎲</div>
              <h3>Gerador de jogos</h3>
              <p>
                Escolha a loteria e gere jogos avulsos ou fechamentos com as
                dezenas que você preferir.
              </p>
            </article>
            <article className="card">
              <div className="icon">▣</div>
              <h3>Histórico</h3>
              <p>Salve seus jogos no aparelho e consulte quando quiser.</p>
            </article>
            <article className="card">
              <div className="icon">↗</div>
              <h3>Compartilhar</h3>
              <p>
                Envie seus jogos para quem você quiser, pelo app que preferir.
              </p>
            </article>
          </div>
          <div className="actions">
            <Link
              className="btn secondary"
              href={`/apps/${APP.slug}/privacidade`}
            >
              Política de privacidade
            </Link>
            <Link className="btn secondary" href={`/apps/${APP.slug}/termos`}>
              Termos de uso
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
