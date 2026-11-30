import Link from "next/link";
import { APPS, DEV_EMAIL, DEV_NAME } from "../../../../libs/apps";

const APP = APPS.doseCerta;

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
        <div className="updated">Última atualização: novembro de 2026</div>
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
          O aplicativo armazena localmente no dispositivo as informações que
          você cadastra: nome do remédio ou cuidado, horário, dias da semana ou
          intervalo de repetição, toque escolhido e, se você ativar o aviso à
          família, o telefone da pessoa de confiança e o tempo de tolerância.
        </p>
        <p>
          Nomes de medicamentos podem ser considerados dados pessoais sensíveis
          (dados referentes à saúde). Por isso, ressaltamos que essas
          informações ficam somente no seu aparelho, não são enviadas aos
          servidores do desenvolvedor e permanecem até que você exclua o
          lembrete ou desinstale o aplicativo. Dependendo das configurações do
          seu Android, o sistema pode incluir dados do app nos backups da sua
          conta Google; esse backup é controlado por você nas configurações do
          aparelho.
        </p>

        <h2>3. Notificações e alarmes</h2>
        <p>
          O aplicativo solicita permissão para exibir notificações e, no Android
          12 ou superior, para agendar alarmes exatos. Essas permissões são
          usadas apenas para disparar os seus lembretes no horário escolhido. O
          aplicativo também pode reagendar os lembretes quando o aparelho é
          reiniciado.
        </p>

        <h2>4. Aviso à pessoa de confiança</h2>
        <p>
          Este recurso é opcional. Se você o ativar e não confirmar um lembrete
          dentro do tempo de tolerância, o aplicativo exibe uma notificação para
          que você decida avisar a pessoa de confiança. Ao escolher WhatsApp ou
          SMS, o aplicativo abre o respectivo app com uma mensagem pronta,
          contendo o nome do lembrete, o horário e o número cadastrado.
        </p>
        <ul>
          <li>
            O aplicativo não envia a mensagem sozinho: você precisa tocar em
            “enviar” no app de mensagens.
          </li>
          <li>
            Depois de enviada, a mensagem é tratada pelo WhatsApp ou pelo
            aplicativo de SMS, conforme as políticas de cada um. O desenvolvedor
            não recebe cópia.
          </li>
          <li>
            Informe apenas contatos que concordem em receber esse tipo de aviso.
          </li>
        </ul>

        <h2>5. O que o aplicativo não coleta</h2>
        <p>
          O aplicativo não coleta a sua localização e não acessa seus contatos,
          câmera ou arquivos do aparelho. O telefone da pessoa de confiança é
          digitado por você.
        </p>

        <h2>6. Publicidade</h2>
        <p>
          O aplicativo utiliza o Google AdMob para exibir anúncios em banner na
          parte inferior da tela principal. O aplicativo solicita anúncios não
          personalizados, mas o Google e seus parceiros podem tratar o
          identificador de publicidade do dispositivo, o endereço IP e
          informações de interação com os anúncios, de acordo com as políticas
          do Google. Você pode redefinir ou limitar o identificador de
          publicidade nas configurações do Android, em{" "}
          <em>Privacidade → Anúncios</em>. Nenhum anúncio é exibido sobre a tela
          de alarme.
        </p>

        <h2>7. Serviços de terceiros — resumo</h2>
        <ul>
          <li>Google AdMob — publicidade</li>
          <li>
            WhatsApp e aplicativo de SMS — acionados somente por você, no aviso
            à família
          </li>
        </ul>
        <p>
          O tratamento realizado por esses serviços está sujeito às respectivas
          políticas de privacidade de cada fornecedor.
        </p>

        <h2>8. Segurança</h2>
        <p>
          Dados armazenados localmente são protegidos pelas medidas de segurança
          do próprio sistema operacional Android. Nenhum sistema pode ser
          considerado absolutamente seguro. Recomendamos manter o bloqueio de
          tela ativado.
        </p>

        <h2>9. Seus direitos</h2>
        <p>
          Como os dados ficam no seu aparelho, você pode editá-los ou excluí-los
          a qualquer momento dentro do aplicativo (botão “Excluir” em cada
          lembrete) ou removendo todos os dados ao desinstalar o app. Para
          outras dúvidas sobre seus direitos como titular de dados, entre em
          contato pelo e-mail abaixo.
        </p>

        <h2>10. Crianças</h2>
        <p>
          O aplicativo não é direcionado especificamente a crianças menores de
          13 anos. Caso você entenda que informações foram fornecidas de maneira
          inadequada por uma criança, entre em contato para que a situação possa
          ser analisada.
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
