# Portal Pedagógico — Coordenação Fundamental II

Aplicação web desenvolvida em **React** e **Tailwind CSS** para centralizar a rotina de entregas pedagógicas e comunicados entre a coordenação escolar e os professores do Ensino Fundamental II.

🔗 **Acesse o projeto online:** 

---

## Funcionalidades

### Área do Professor (`/professores`)
- **Envio categorizado de documentos:** Upload separado para **Planejamentos**, **Provas** e **Calendários**.
- **Organização por bimestre:** Seleção do bimestre de referência (`1º` ao `4º Bimestre`), criando ou direcionando automaticamente o arquivo para a subpasta correspondente no Google Drive.
- **Compartilhamento automático:** O arquivo enviado é compartilhado com o e-mail informado pelo professor para facilitar feedbacks e revisões diretas no documento.
- **Padronização de nomes e validação:** Validação de extensão (`.pdf`, `.doc`, `.docx`, `.xls`, `.xlsx`) e tamanho máximo antes do envio, além de renomeação automática com disciplina, bimestre e nome do docente.

### Área da Coordenação (`/coordenacao`)
- **Acesso protegido por senha:** Validação no front-end e no back-end (Google Apps Script via `PropertiesService`) antes de liberar o disparo de comunicados.
- **Disparo de comunicados:** Envio de avisos por **e-mail** em cópia oculta (`BCC`) a partir da lista de docentes cadastrada no Google Sheets e geração de mensagem formatada para encaminhamento rápido no **WhatsApp**.
- **Histórico de atividades (Log):** Registro automático de data/hora, tipo de envio, responsável, disciplina e link direto do arquivo em uma aba de log no Google Sheets.

---

## Tecnologias Utilizadas

- **Front-end:** React, Vite, Tailwind CSS, React Router DOM
- **Integração e Automação:** Google Apps Script (Web App)
- **Armazenamento e Dados:** Google Drive API (`DriveApp`), Google Sheets API (`SpreadsheetApp`) e `MailApp`
- **Hospedagem:** Vercel / Netlify
