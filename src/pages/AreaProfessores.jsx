import { useState } from 'react';

const CATEGORIAS = [
  { id: 'planejamento', label: 'Planejamento' },
  { id: 'prova', label: 'Provas' },
  { id: 'calendario', label: 'Calendário' }
];

const BIMESTRES = [
  { id: '1-bimestre', label: '1º Bimestre' },
  { id: '2-bimestre', label: '2º Bimestre' },
  { id: '3-bimestre', label: '3º Bimestre' },
  { id: '4-bimestre', label: '4º Bimestre' }
];

const EXTENSOES_PERMITIDAS = ['.pdf', '.doc', '.docx', '.xls', '.xlsx'];
const TAMANHO_MAXIMO_MB = 8;
const TAMANHO_MAXIMO_BYTES = TAMANHO_MAXIMO_MB * 1024 * 1024;
const SCRIPT_URL = import.meta.env.VITE_SCRIPT_URL;

function validarArquivo(file) {
  if (!file) return 'Selecione um arquivo para enviar.';
  if (file.size === 0) return 'O arquivo selecionado está vazio.';

  const nomeLower = file.name.toLowerCase();
  const extensaoValida = EXTENSOES_PERMITIDAS.some((ext) => nomeLower.endsWith(ext));
  if (!extensaoValida) {
    return `Formato não permitido. Use: ${EXTENSOES_PERMITIDAS.join(', ')}.`;
  }

  if (file.size > TAMANHO_MAXIMO_BYTES) {
    const tamanhoMB = (file.size / (1024 * 1024)).toFixed(1);
    return `Arquivo muito grande (${tamanhoMB} MB). Limite: ${TAMANHO_MAXIMO_MB} MB.`;
  }

  return '';
}

function converterParaBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = (error) => reject(error);
  });
}

export default function AreaProfessores() {
  const [categoria, setCategoria] = useState('planejamento');
  const [bimestre, setBimestre] = useState('1-bimestre');
  const [nome, setNome] = useState('');
  const [materia, setMateria] = useState('');
  const [email, setEmail] = useState('');
  const [arquivo, setArquivo] = useState(null);
  const [erroArquivo, setErroArquivo] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [mensagemStatus, setMensagemStatus] = useState('');

  const handleSelecionarArquivo = (e) => {
    const file = e.target.files?.[0];
    setMensagemStatus('');

    if (!file) {
      setArquivo(null);
      setErroArquivo('');
      return;
    }

    const erro = validarArquivo(file);
    if (erro) {
      setArquivo(null);
      setErroArquivo(erro);
      e.target.value = '';
      return;
    }

    setErroArquivo('');
    setArquivo(file);
  };

  const handleEnvioArquivo = async (e) => {
    e.preventDefault();

    const erro = validarArquivo(arquivo);
    if (erro) {
      setErroArquivo(erro);
      return;
    }

    if (!SCRIPT_URL) {
      setMensagemStatus('Configure a variável VITE_SCRIPT_URL no arquivo .env.');
      return;
    }

    setEnviando(true);
    setMensagemStatus('');

    try {
      const base64 = await converterParaBase64(arquivo);
      const rotuloBimestre = BIMESTRES.find((b) => b.id === bimestre)?.label || bimestre;

      const payload = {
        acao: 'upload_arquivo',
        categoria,
        bimestre,
        nome,
        materia,
        email,
        nomeArquivo: `${materia.toUpperCase()} - ${rotuloBimestre} - ${nome} - ${arquivo.name}`,
        mimeType: arquivo.type,
        dadosArquivo: base64
      };

      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      setMensagemStatus('Arquivo enviado e compartilhado com sucesso!');
      setNome('');
      setMateria('');
      setEmail('');
      setArquivo(null);
      setErroArquivo('');
      e.target.reset();
    } catch {
      setMensagemStatus('Erro ao enviar o arquivo. Tente novamente.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={handleEnvioArquivo} className="p-6 space-y-5">
      <div>
        <span className="block text-sm font-medium text-slate-700 mb-2">
          O que você deseja enviar?
        </span>
        <div className="grid grid-cols-3 gap-3">
          {CATEGORIAS.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setCategoria(item.id)}
              className={`py-2.5 px-3 rounded-lg border text-sm font-medium transition-all ${
                categoria === item.id
                  ? 'bg-emerald-50 border-emerald-600 text-emerald-800 ring-1 ring-emerald-600'
                  : 'border-slate-300 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="select-bimestre" className="block text-sm font-medium text-slate-700 mb-1">
          Bimestre de referência
        </label>
        <select
          id="select-bimestre"
          value={bimestre}
          onChange={(e) => setBimestre(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:border-emerald-600"
        >
          {BIMESTRES.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="nome-professor" className="block text-sm font-medium text-slate-700 mb-1">
            Nome do Professor(a)
          </label>
          <input
            id="nome-professor"
            type="text"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Ana Silva"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-emerald-600"
          />
        </div>

        <div>
          <label htmlFor="materia-professor" className="block text-sm font-medium text-slate-700 mb-1">
            Disciplina / Matéria
          </label>
          <input
            id="materia-professor"
            type="text"
            required
            value={materia}
            onChange={(e) => setMateria(e.target.value)}
            placeholder="Ex: Matemática"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-emerald-600"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email-professor" className="block text-sm font-medium text-slate-700 mb-1">
          E-mail (para compartilhamento e feedback)
        </label>
        <input
          id="email-professor"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="professor@escola.com"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-emerald-600"
        />
      </div>

      <div>
        <label htmlFor="input-arquivo" className="block text-sm font-medium text-slate-700 mb-1">
          Arquivo ({EXTENSOES_PERMITIDAS.join(', ')} — até {TAMANHO_MAXIMO_MB} MB)
        </label>
        <input
          id="input-arquivo"
          type="file"
          required
          accept={EXTENSOES_PERMITIDAS.join(',')}
          aria-invalid={Boolean(erroArquivo)}
          aria-describedby={erroArquivo ? 'erro-arquivo' : undefined}
          onChange={handleSelecionarArquivo}
          className="w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
        />
        {erroArquivo && (
          <p id="erro-arquivo" role="alert" className="text-xs text-red-600 font-medium mt-1">
            {erroArquivo}
          </p>
        )}
      </div>

      {mensagemStatus && (
        <div role="status" className="p-3 rounded-lg bg-emerald-50 text-emerald-800 text-sm border border-emerald-200">
          {mensagemStatus}
        </div>
      )}

      <button
        type="submit"
        disabled={enviando || Boolean(erroArquivo)}
        className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-400 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors"
      >
        {enviando ? 'Enviando para a nuvem...' : 'Enviar documento'}
      </button>
    </form>
  );
}
