import Link from "next/link";
import { APPS, DEV_EMAIL, DEV_NAME } from "../../../../libs/apps";

const APP = APPS.numeroFacil;

export default function TermsPage() {
  return (
    <main>
      <header className="container nav">
        <Link href="/" className="logo">
          {DEV_NAME}
          <span>.</span>
        </Link>
        <Link href={`/apps/${APP.slug}`} className="btn secondary">
          ← {APP.shortName}
        </Link>
      </header>
      <article className="container legal">
        <div className="eyebrow">{APP.name}</div>
        <h1>Termos de Uso</h1>
        <div className="updated">Última atualização: dezembro de 2026</div>

        <div className="notice">
          O app gera combinações de números para sua organização pessoal. Ele
          não vende apostas, não é afiliado à Caixa Econômica Federal e não
          garante prêmios.
        </div>

        <h1 style={{ display: "none" }} aria-hidden="true" />

        <h2>1. Uso do aplicativo</h2>
        <p>
          O aplicativo oferece ferramentas para gerar, organizar e compartilhar
          jogos das loterias Lotofácil, Mega-Sena, Quina e Lotomania, para fins
          de entretenimento e organização pessoal. Você é responsável pelos
          jogos que gera e por conferir os números antes de qualquer aposta.
        </p>

        <h2>2. Sem garantia de resultado</h2>
        <p>
          Os sorteios das loterias são aleatórios. Nenhum método, incluindo
          fechamentos e outras combinações geradas pelo app, aumenta a
          probabilidade de um jogo individual ser sorteado nem garante prêmio.
          Os cálculos de probabilidade exibidos, quando houver, têm caráter
          informativo.
        </p>

        <h2>3. Sem relação com as loterias oficiais</h2>
        <p>
          O aplicativo é independente. Ele não realiza nem registra apostas, não
          vende bilhetes e não tem vínculo com a Caixa Econômica Federal ou com
          qualquer operadora de loterias. Apostas oficiais só podem ser feitas
          em canais autorizados.
        </p>

        <h2>4. Uso por maiores de 18 anos e jogo responsável</h2>
        <p>
          Apostas em loterias são permitidas apenas para maiores de 18 anos. O
          aplicativo não é destinado a menores. Aposte com moderação: jogos de
          azar podem causar dependência. Se você sentir que perdeu o controle,
          procure ajuda profissional.
        </p>

        <h2>5. Compartilhamento</h2>
        <p>
          A função de compartilhar envia o texto dos jogos pelo aplicativo que
          você escolher. O desenvolvedor não controla o que acontece depois
          disso.
        </p>

        <h2>6. Publicidade</h2>
        <p>
          O aplicativo exibe anúncios de terceiros por meio do Google AdMob,
          incluindo banners, anúncios em tela cheia e anúncios premiados. O
          conteúdo dos anúncios é determinado pelo Google e seus parceiros, não
          pelo desenvolvedor, e não representa recomendação de produtos ou
          serviços.
        </p>

        <h2>7. Disponibilidade</h2>
        <p>
          Buscamos manter o aplicativo funcionando corretamente, mas recursos
          podem ser alterados, suspensos ou descontinuados sem aviso prévio e
          sem garantia de disponibilidade contínua.
        </p>

        <h2>8. Responsabilidade</h2>
        <p>
          Na medida permitida pela legislação aplicável, o desenvolvedor não se
          responsabiliza por perdas financeiras decorrentes de apostas feitas
          com base nos jogos gerados, por erros de digitação ou conferência de
          números, nem por falhas em serviços de terceiros. O aplicativo não
          deve ser usado como única referência para decisões financeiras.
        </p>

        <h2>9. Propriedade intelectual</h2>
        <p>
          O código, o design e os recursos visuais do aplicativo são de
          titularidade do desenvolvedor. Os nomes das loterias pertencem aos
          seus respectivos titulares e são citados apenas para identificar as
          modalidades.
        </p>

        <h2>10. Alterações</h2>
        <p>
          Estes termos podem ser atualizados quando houver mudanças relevantes
          no aplicativo ou em suas condições de uso. A data de atualização no
          topo da página será alterada quando uma nova versão for publicada.
        </p>

        <h2>11. Contato</h2>
        <p>
          Para dúvidas sobre estes termos, entre em contato pelo e-mail{" "}
          <a href={`mailto:${DEV_EMAIL}`}>{DEV_EMAIL}</a>.
        </p>
      </article>
    </main>
  );
}
