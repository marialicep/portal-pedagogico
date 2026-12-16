import { useState } from 'react';

const SCRIPT_URL = import.meta.env.VITE_SCRIPT_URL;
const SENHA_ESPERADA = import.meta.env.VITE_SENHA_COORDENACAO || 'coord2026';

export default function AreaCoordenacao() {
  const [senhaDigitada, setSenhaDigitada] = useState('');
  const [senhaAtiva, setSenhaAtiva] = useState('');
  const [autenticada, setAutenticada] = useState(false);
  const [erroSenha, setErroSenha] = useState('');

  const [tituloComunicado, setTituloComunicado] = useState('');
  const [textoComunicado, setTextoComunicado] = useState('');
  const [enviandoEmail, setEnviandoEmail] = useState(false);
  const [statusComunicado, setStatusComunicado] = useState('');

  const handleDesbloquear = (e) => {
    e.preventDefault();
    if (senhaDigitada === SENHA_ESPERADA) {
      setSenhaAtiva(senhaDigitada);
      setAutenticada(true);
      setErroSenha('');
      setSenhaDigitada('');
    } else {
      setErroSenha('Senha incorreta. Tente novamente.');
    }
  };

  const handleBloquear = () => {
    setAutenticada(false);
    setSenhaAtiva('');
    setStatusComunicado('');
  };

  const handleWhatsApp = () => {
    const mensagemFormatada = `*COMUNICADO DA COORDENAÇÃO*\n\n*${tituloComunicado}*\n\n${textoComunicado}`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(mensagemFormatada)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleEnviarEmail = async () => {
    if (!tituloComunicado.trim() || !textoComunicado.trim()) return;

    if (!SCRIPT_URL) {
      setStatusComunicado('Configure a variável VITE_SCRIPT_URL no arquivo .env.');
      return;
    }

    setEnviandoEmail(true);
    setStatusComunicado('');

    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          acao: 'enviar_comunicado',
          senha: senhaAtiva,
          titulo: tituloComunicado,
          mensagem: textoComunicado
        })
      });

      setStatusComunicado('Solicitação de envio de e-mail enviada.');
      setTituloComunicado('');
      setTextoComunicado('');
    } catch {
      setStatusComunicado('Erro ao solicitar o envio do e-mail.');
    } finally {
      setEnviandoEmail(false);
    }
  };

  if (!autenticada) {
    return (
      <form onSubmit={handleDesbloquear} className="p-6 space-y-4">
        <div className="flex flex-col items-center justify-center gap-4">
          <h2 className="text-xl text-center font-semibold text-tinta bg-highlight/15 py-2 w-80 rounded-sm">
            Acesso restrito à coordenação
          </h2>
          <p className="text-base text-tinta">
            Digite a senha para redigir e enviar comunicados.
          </p>
        </div>

        <div>
          <label htmlFor="senha-coordenacao" className="block text-base font-medium text-tinta mb-4">
            Senha de acesso:
          </label>
          <input
            id="senha-coordenacao"
            type="password"
            required
            value={senhaDigitada}
            onChange={(e) => setSenhaDigitada(e.target.value)}
            placeholder="Digite a senha"
            className="w-full rounded-lg border border-dark/50 px-3 py-2 text-sm focus:outline-none focus:border-dark focus:ring-1 focus:ring-dark"
          />
        </div>

        {erroSenha && (
          <p role="alert" className="text-sm text-highlight font-medium">
            {erroSenha}
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-dark hover:bg-dark/90 text-background font-semibold py-2.5 px-4 rounded-sm transition-colors text-shadow-md text-lg"
        >
          Desbloquear área
        </button>
      </form>
    );
  }

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between border-b border-background-dark/50 pb-4">
        <span className="text-xs font-medium text-tinta bg-highlight/15 px-2.5 py-1 rounded-sm">
          Coordenação autenticada
        </span>
        <button
          type="button"
          onClick={handleBloquear}
          className="text-xs font-medium text-tinta hover:text-tinta/90 hover:text-sm underline"
        >
          Bloquear aba
        </button>
      </div>

      <div>
        <label htmlFor="titulo-comunicado" className="block text-base font-medium text-tinta mb-4">
          Título do Comunicado
        </label>
        <input
          id="titulo-comunicado"
          type="text"
          value={tituloComunicado}
          onChange={(e) => setTituloComunicado(e.target.value)}
          placeholder="Ex: Prazo de entrega das avaliações"
          className="w-full rounded-sm border border-dark/50 px-3 py-2 text-sm focus:outline-none focus:border-dark focus:ring-1 focus:ring-dark"
        />
      </div>

      <div>
        <label htmlFor="texto-comunicado" className="block text-base font-medium text-tinta mb-4">
          Corpo do Comunicado
        </label>
        <textarea
          id="texto-comunicado"
          rows="5"
          value={textoComunicado}
          onChange={(e) => setTextoComunicado(e.target.value)}
          placeholder="Escreva aqui as orientações para os professores..."
          className="w-full rounded-lg border border-dark/50 px-3 py-2 text-sm focus:outline-none focus:border-dark focus:ring-1 focus:ring-dark"
        />
      </div>

      {statusComunicado && (
        <div role="status" className="p-3 rounded-sm bg-background-dark/20 text-tinta text-sm border border-dark">
          {statusComunicado}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 items-center justify-center pt-2">
        <button
          type="button"
          onClick={handleWhatsApp}
          disabled={!tituloComunicado.trim() || !textoComunicado.trim()}
          className="flex justify-center items-center gap-3 bg-green-600 hover:bg-green-700 disabled:bg-slate-300 text-background text-shadow-md font-semibold min-w-[50%] py-2.5 rounded-sm transition-colors"
        >
          <img src="/whatsapp-icon.png" alt="WhatsApp" className="w-5 h-5" />
          Encaminhar via WhatsApp
        </button>

        <button
          type="button"
          onClick={handleEnviarEmail}
          disabled={!tituloComunicado.trim() || !textoComunicado.trim() || enviandoEmail}
          className="flex justify-center items-center gap-3 bg-dark hover:bg-dark/90 disabled:bg-slate-300 text-background text-shadow-md font-semibold min-w-[50%] py-2.5 rounded-sm transition-colors"
        >
          <img src="/gmail-icon.png" alt="E-mail" className="w-5 h-5" />
          {enviandoEmail ? 'Enviando...' : 'Encaminhar via E-mail'}
        </button>
      </div>
    </div>
  );
}
