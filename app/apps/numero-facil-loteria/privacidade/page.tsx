import Link from "next/link";
import { APPS, DEV_EMAIL, DEV_NAME } from "../../../../libs/apps";

const APP = APPS.numeroFacil;

export default function PrivacyPage() {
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
        <h1>Política de Privacidade</h1>
        <div className="updated">Última atualização: dezembro de 2026</div>
        <div className="notice">
          Esta política descreve, em linguagem simples, como o aplicativo trata
          informações e quais serviços de terceiros participam do seu
          funcionamento. O app não exige cadastro e não possui servidor do
          desenvolvedor.
        </div>

        <h2>1. Quem somos</h2>
        <p>
          O aplicativo é desenvolvido por {DEV_NAME}. Para assuntos relacionados
          à privacidade, entre em contato pelo e-mail{" "}
          <a href={`mailto:${DEV_EMAIL}`}>{DEV_EMAIL}</a>.
        </p>

        <h2>2. Informações armazenadas no dispositivo</h2>
        <p>
          O aplicativo armazena localmente no dispositivo as informações geradas
          ou salvas por você: jogos gerados, jogos salvos no histórico e suas
          preferências de uso. Esses dados são usados apenas para o
          funcionamento do app, não são enviados a servidores do desenvolvedor e
          permanecem no aparelho até que você os exclua ou desinstale o
          aplicativo.
        </p>

        <h2>3. Compartilhamento de jogos</h2>
        <p>
          Quando você usa a função de compartilhar, o aplicativo abre o menu de
          compartilhamento do Android com o texto dos jogos. A escolha do
          aplicativo e do destinatário é sua, e o conteúdo passa a ser tratado
          pelo aplicativo escolhido, conforme a política dele. O desenvolvedor
          não recebe cópia.
        </p>

        <h2>4. O que o aplicativo não coleta</h2>
        <p>
          O aplicativo não exige conta e não coleta nome, e-mail ou telefone.
          Ele não coleta a sua localização e não acessa seus contatos, câmera ou
          arquivos do aparelho.{" "}
          {/* CONFIRMAR: conferir as permissões no AndroidManifest gerado */}
        </p>

        <h2>5. Publicidade</h2>
        <p>
          O aplicativo utiliza o Google AdMob para exibir anúncios em banner, em
          tela cheia (intersticiais) e anúncios premiados (em que você escolhe
          assistir para obter algum benefício no app). O Google e seus parceiros
          podem tratar o identificador de publicidade do dispositivo, o endereço
          IP e informações de interação com os anúncios, de acordo com as
          configurações do dispositivo, da região e das políticas do Google.
          Você pode redefinir ou limitar o identificador de publicidade nas
          configurações do Android, em <em>Privacidade → Anúncios</em>.
        </p>

        <h2>6. Analytics e relatórios de falha</h2>
        <p>
          O aplicativo utiliza Firebase Analytics e Firebase Crashlytics. O
          Analytics coleta dados agregados sobre o uso de funcionalidades e
          eventos configurados pelo desenvolvedor. O Crashlytics coleta
          relatórios técnicos de falha (como registros de erro e informações do
          dispositivo) para ajudar a identificar e corrigir problemas. Esses
          serviços podem utilizar identificadores do aplicativo ou do
          dispositivo. Os jogos que você gera ou salva não são enviados a esses
          serviços.{" "}
          {/* CONFIRMAR: conferir em src/services (telemetria) quais eventos são registrados */}
        </p>

        <h2>7. Serviços de terceiros — resumo</h2>
        <ul>
          <li>Google AdMob — publicidade</li>
          <li>Firebase Analytics — uso agregado do app</li>
          <li>Firebase Crashlytics — relatórios de falha</li>
        </ul>
        <p>
          O tratamento realizado por esses serviços está sujeito às respectivas
          políticas de privacidade de cada fornecedor.
        </p>

        <h2>8. Segurança</h2>
        <p>
          Todas as comunicações com serviços externos utilizam HTTPS. Dados
          armazenados localmente são protegidos pelas medidas de segurança do
          próprio sistema operacional Android. Nenhum sistema pode ser
          considerado absolutamente seguro.
        </p>

        <h2>9. Seus direitos</h2>
        <p>
          Como os dados ficam no seu aparelho, você pode excluí-los a qualquer
          momento dentro do aplicativo ou ao desinstalá-lo. Para outras dúvidas
          sobre seus direitos como titular de dados, entre em contato pelo
          e-mail abaixo.
        </p>

        <h2>10. Menores de idade</h2>
        <p>
          O aplicativo trata de jogos de loteria, que são proibidos para menores
          de 18 anos, e não é destinado a esse público. Caso você entenda que um
          menor utilizou o aplicativo, entre em contato para que a situação
          possa ser analisada.
        </p>

        <h2>11. Alterações</h2>
        <p>
          Esta política pode ser atualizada para refletir mudanças no
          aplicativo, nos serviços utilizados ou em requisitos legais. A data de
          atualização no topo da página será alterada quando uma nova versão for
          publicada.
        </p>

        <h2>12. Contato</h2>
        <p>
          Dúvidas ou solicitações relacionadas à privacidade podem ser
          encaminhadas para <a href={`mailto:${DEV_EMAIL}`}>{DEV_EMAIL}</a>.
        </p>
      </article>
    </main>
  );
}
