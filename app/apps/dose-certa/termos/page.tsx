import Link from "next/link";
import { APPS, DEV_EMAIL, DEV_NAME } from "../../../../libs/apps";

const APP = APPS.doseCerta;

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
        <div className="updated">Última atualização: novembro de 2026</div>

        <div className="notice">
          O Dose Certa é uma ferramenta de lembrete. Ele não indica
          medicamentos, doses ou horários e não substitui a orientação de um
          profissional de saúde.
        </div>

        <h2>1. Uso do aplicativo</h2>
        <p>
          O aplicativo fornece lembretes com alarme para organização pessoal de
          medicamentos e cuidados diários. Você é responsável pelas informações
          cadastradas e por conferir se elas correspondem ao que foi prescrito
          ou orientado.
        </p>

        <h2>2. Não substitui orientação profissional</h2>
        <p>
          O aplicativo não é um dispositivo médico, não faz diagnóstico e não
          recomenda tratamentos. Dúvidas sobre medicamentos, doses ou horários
          devem ser esclarecidas com médico ou farmacêutico. Em caso de
          emergência, procure imediatamente um serviço de urgência, como o SAMU
          (192).
        </p>

        <h2>3. Funcionamento dos alarmes e limitações</h2>
        <p>
          Os lembretes dependem de recursos do Android e podem atrasar ou não
          tocar em situações como:
        </p>
        <ul>
          <li>permissão de notificações ou de alarmes exatos não concedida;</li>
          <li>
            restrições de bateria ou de execução em segundo plano impostas pelo
            fabricante do aparelho;
          </li>
          <li>modo Não perturbar, volume baixo ou aparelho desligado;</li>
          <li>app encerrado à força nas configurações do sistema.</li>
        </ul>
        <p>
          Por isso, o aplicativo não garante a entrega de todos os lembretes.
          Recomendamos testar o alarme, manter as permissões ativas e não
          depender exclusivamente do app para tratamentos críticos.
        </p>

        <h2>4. Aviso à pessoa de confiança</h2>
        <p>
          O aviso à família é um recurso auxiliar e opcional. Ele depende de
          você tocar em “enviar” no WhatsApp ou no aplicativo de SMS, de o
          aparelho ter um desses aplicativos instalado e de o aviso estar
          agendado. Os avisos são renovados quando o app é aberto; se ele ficar
          mais de uma semana sem ser aberto, os avisos à família deixam de ser
          renovados. O aplicativo não faz ligações nem aciona serviços de
          emergência. Informe apenas contatos que concordem em receber essas
          mensagens.
        </p>

        <h2>5. Publicidade</h2>
        <p>
          O aplicativo exibe anúncios de terceiros por meio do Google AdMob. O
          conteúdo dos anúncios é determinado pelo Google e seus parceiros, não
          pelo desenvolvedor, e não representa recomendação de produtos ou
          tratamentos.
        </p>

        <h2>6. Disponibilidade</h2>
        <p>
          Buscamos manter o aplicativo funcionando corretamente, mas recursos
          podem ser alterados, suspensos ou descontinuados sem aviso prévio e
          sem garantia de disponibilidade contínua.
        </p>

        <h2>7. Responsabilidade</h2>
        <p>
          Na medida permitida pela legislação aplicável, o desenvolvedor não se
          responsabiliza por danos decorrentes de falhas ou atrasos de
          lembretes, de informações cadastradas incorretamente, do uso do app
          como única forma de controle de um tratamento ou de falhas em serviços
          de terceiros, como o sistema Android, o WhatsApp e o aplicativo de
          SMS.
        </p>

        <h2>8. Propriedade intelectual</h2>
        <p>
          O código, o design e os recursos visuais do aplicativo, incluindo os
          toques de alarme, são de titularidade do desenvolvedor.
        </p>

        <h2>9. Alterações</h2>
        <p>
          Estes termos podem ser atualizados quando houver mudanças relevantes
          no aplicativo ou em suas condições de uso. A data de atualização no
          topo da página será alterada quando uma nova versão for publicada.
        </p>

        <h2>10. Contato</h2>
        <p>
          Para dúvidas sobre estes termos, entre em contato pelo e-mail{" "}
          <a href={`mailto:${DEV_EMAIL}`}>{DEV_EMAIL}</a>.
        </p>
      </article>
    </main>
  );
}
