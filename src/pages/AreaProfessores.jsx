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

const DISCIPLINAS_FUNDAMENTAL_II = [
  'Língua Portuguesa',
  'Matemática',
  'Ciências',
  'História',
  'Geografia',
  'Arte',
  'Educação Física',
  'Língua Inglesa',
  'Ensino Religioso'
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
    return `Esse formato não é permitido. Use: ${EXTENSOES_PERMITIDAS.join(', ')}.`;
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
        <span className="block text-base font-medium text-tinta mb-4">
          O que você deseja enviar?
        </span>
        <div className="grid grid-cols-3 gap-3">
          {CATEGORIAS.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setCategoria(item.id)}
              className={`py-2.5 px-3 rounded-sm border text-base font-medium transition-all ${
                categoria === item.id
                  ? 'bg-background-dark/20 border-dark text-tinta ring-1 ring-dark'
                  : 'border-dark/50 text-tinta/50 hover:bg-background-dark/10 hover:text-tinta/70 hover:border-dark/70'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="select-bimestre" className="block text-base font-medium text-tinta mb-4">
          Bimestre de referência
        </label>
        <select
          id="select-bimestre"
          value={bimestre}
          onChange={(e) => setBimestre(e.target.value)}
          className="w-full rounded-sm border border-dark/50 bg-background-dark/20 px-3 py-2 text-sm focus:outline-none focus:border-dark focus:ring-1 ring-dark-blue"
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
          <label htmlFor="nome-professor" className="block text-base font-medium text-tinta mb-4">
            Nome do Professor:
          </label>
          <input
            id="nome-professor"
            type="text"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Ana Silva"
            className="w-full rounded-sm border border-dark/50 bg-background-dark/20 px-3 py-2 text-sm focus:outline-none focus:border-dark focus:ring-1 ring-dark-blue"
          />
        </div>

        <div>
          <label htmlFor="materia-professor" className="block text-base font-medium text-tinta mb-4">
            Disciplina:
          </label>
          <select
    id="select-materia"
    required
    value={materia}
    onChange={(e) => setMateria(e.target.value)}
            className="w-full rounded-sm border border-dark/50 bg-background-dark/20 px-3 py-2 text-sm focus:outline-none focus:border-dark focus:ring-1 ring-dark-blue"
          >
            <option value="">Selecione a disciplina</option>
            {DISCIPLINAS_FUNDAMENTAL_II.map((disciplina) => (
              <option key={disciplina} value={disciplina}>
                {disciplina}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="email-professor" className="block text-base font-medium text-tinta mb-4">
          E-mail (para compartilhamento e feedback):
        </label>
        <input
          id="email-professor"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="professor@escola.com"
          className="w-full rounded-sm border border-dark/50 bg-background-dark/20 px-3 py-2 text-sm focus:outline-none focus:border-dark focus:ring-1 ring-dark-blue"
        />
      </div>

      <div>
        <label htmlFor="input-arquivo" className="block text-base font-medium text-tinta mb-4">
          Upload de arquivo ({EXTENSOES_PERMITIDAS.join(', ')} — até {TAMANHO_MAXIMO_MB} MB)
        </label>
        <input
          id="input-arquivo"
          type="file"
          required
          accept={EXTENSOES_PERMITIDAS.join(',')}
          aria-invalid={Boolean(erroArquivo)}
          aria-describedby={erroArquivo ? 'erro-arquivo' : undefined}
          onChange={handleSelecionarArquivo}
          className="w-full text-sm text-tinta file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border file:text-sm file:font-semibold file:bg-background-dark/20 file:text-tinta hover:file:bg-background-dark/50 cursor-pointer"
        />
        {erroArquivo && (
          <p id="erro-arquivo" role="alert" className="text-sm text-highlight font-bold mt-1">
            {erroArquivo}
          </p>
        )}
      </div>

      {mensagemStatus && (
        <div role="status" className="p-3 rounded-sm bg-green-100 text-green-800 text-sm border border-green-500">
          {mensagemStatus}
        </div>
      )}

      <button
        type="submit"
        disabled={enviando || Boolean(erroArquivo)}
        className="w-full text-lg font-semibold text-shadow-md bg-dark hover:bg-dark/90 text-background py-2.5 px-4 rounded-sm transition-colors disabled:cursor-not-allowed disabled:bg-slate-400 disabled:text-slate-200"
      >
        {enviando ? 'Enviando para a nuvem...' : 'Enviar documento'}
      </button>
    </form>
  );
}
