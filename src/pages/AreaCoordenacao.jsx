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
        <div>
          <h2 className="text-base font-semibold text-slate-800">
            Acesso restrito à coordenação
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Digite a senha para redigir e enviar comunicados.
          </p>
        </div>

        <div>
          <label htmlFor="senha-coordenacao" className="block text-sm font-medium text-slate-700 mb-1">
            Senha de acesso
          </label>
          <input
            id="senha-coordenacao"
            type="password"
            required
            value={senhaDigitada}
            onChange={(e) => setSenhaDigitada(e.target.value)}
            placeholder="Digite a senha"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-emerald-600"
          />
        </div>

        {erroSenha && (
          <p role="alert" className="text-xs text-red-600 font-medium">
            {erroSenha}
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors"
        >
          Desbloquear área
        </button>
      </form>
    );
  }

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <span className="text-xs font-medium text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full">
          Coordenação autenticada
        </span>
        <button
          type="button"
          onClick={handleBloquear}
          className="text-xs font-medium text-slate-500 hover:text-slate-800 underline"
        >
          Bloquear aba
        </button>
      </div>

      <div>
        <label htmlFor="titulo-comunicado" className="block text-sm font-medium text-slate-700 mb-1">
          Título do Comunicado
        </label>
        <input
          id="titulo-comunicado"
          type="text"
          value={tituloComunicado}
          onChange={(e) => setTituloComunicado(e.target.value)}
          placeholder="Ex: Prazo de entrega das avaliações"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-emerald-600"
        />
      </div>

      <div>
        <label htmlFor="texto-comunicado" className="block text-sm font-medium text-slate-700 mb-1">
          Mensagem
        </label>
        <textarea
          id="texto-comunicado"
          rows="5"
          value={textoComunicado}
          onChange={(e) => setTextoComunicado(e.target.value)}
          placeholder="Escreva aqui as orientações para os professores..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-emerald-600"
        />
      </div>

      {statusComunicado && (
        <div role="status" className="p-3 rounded-lg bg-emerald-50 text-emerald-800 text-sm border border-emerald-200">
          {statusComunicado}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="button"
          onClick={handleWhatsApp}
          disabled={!tituloComunicado.trim() || !textoComunicado.trim()}
          className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-slate-300 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors"
        >
          Encaminhar via WhatsApp
        </button>

        <button
          type="button"
          onClick={handleEnviarEmail}
          disabled={!tituloComunicado.trim() || !textoComunicado.trim() || enviandoEmail}
          className="flex-1 bg-slate-800 hover:bg-slate-900 disabled:bg-slate-300 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors"
        >
          {enviandoEmail ? 'Enviando...' : 'Disparar por E-mail'}
        </button>
      </div>
    </div>
  );
}
