import Link from "next/link";
import { APPS, DEV_NAME } from "../../../libs/apps";

const APP = APPS.doseCerta;

export default function DoseCertaPage() {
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
          <h1>{APP.shortName}</h1>
          <p className="lead">
            Lembretes de remédios e cuidados diários, com alarme, confirmação e
            aviso opcional a uma pessoa de confiança.
          </p>
          <div className="actions">
            <span className="badge">Versão 1.0.0</span>
            <span className="badge">Android</span>
          </div>
          <div className="notice">
            O Dose Certa é um lembrete e não substitui a orientação de um médico
            ou farmacêutico.
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid">
            <article className="card">
              <div className="icon">⏰</div>
              <h3>Lembretes</h3>
              <p>
                Escolha o horário e repita em dias da semana ou a cada algumas
                horas.
              </p>
            </article>
            <article className="card">
              <div className="icon">✓</div>
              <h3>Confirmação</h3>
              <p>
                Confirme com “Tomei” ou adie por 10 minutos, direto na
                notificação ou na tela do alarme.
              </p>
            </article>
            <article className="card">
              <div className="icon">✉</div>
              <h3>Aviso à família</h3>
              <p>
                Se o lembrete não for confirmado, o app prepara uma mensagem de
                WhatsApp ou SMS para a pessoa de confiança.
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
