# 🌾 Conecta Feira - Itaiópolis / SC

Plataforma Web de Inclusão Digital e Conectividade para os Pequenos Produtores Rurais da Feira Municipal de Itaiópolis - SC.

---

## 🚀 O Que Foi Implementado & Novidades

### 1. 🗄️ Banco de Dados Relacional no Firebase Cloud Firestore
- **Modelagem Relacional (1:N)**:
  - Coleção `produtores`: Armazena dados dos produtores rurais (nome, comunidade, WhatsApp, história, foto).
  - Coleção `produtos`: Armazena os produtos e vincula-os ao produtor responsável através da chave estrangeira **`produtor_id`**.
- **Consultas Relacionais (JOIN)**: O sistema realiza a junção concorrente de dados no cliente para associar cada produto ao seu respectivo produtor automaticamente.

### 2. 🛍️ Sacola de Encomendas & Gerador de Dúvidas via WhatsApp API
- **Carrinho Interativo ("Sacola da Feira")**:
  - Botão **"+ Adicionar à Sacola"** em cada produto.
  - Contador dinâmico de itens no cabeçalho e botão flutuante no canto inferior direito.
  - Gaveta (*Drawer*) com controle de quantidades (`+` / `-`) e agrupamento de produtos por produtor.
- **Dúvidas Frequentes do Consumidor**:
  - Seleção por checkbox para incluir dúvidas automáticas na mensagem (ex: *"Quando você estará na feira nesta semana?"*, *"Você vende ou entrega fora dos dias de feira?"*, *"Quais os horários e formas de pagamento?"*).
  - Campo de observação personalizada.
- **Mensagem Formatada no WhatsApp**:
  - Gera um texto codificado no padrão `https://wa.me/{telefone}?text=...` contendo os produtos encomendados, valores e perguntas selecionadas.

### 3. ⚙️ Painel Administrativo Integrado (SPA)
- Incorporado diretamente no `index.html` (sem necessidade de páginas externas).
- **Aba 1 - Cadastrar Produtor**: Registra o produtor com upload de fotos no Firebase Storage.
- **Aba 2 - Cadastrar Produto**: Carrega os produtores existentes via `<select>` dinâmico para garantir o vínculo relacional (`produtor_id`).
- **Atualização em Tempo Real**: Assim que um produto ou produtor é cadastrado, a vitrine pública é atualizada instantaneamente.

### 4. 📐 Arquitetura Modular & Reestruturação do Código
Organização profissional dos arquivos do projeto em módulos isolados:

```
index/
├── index.html            # Estrutura HTML limpa da Vitrine e Painel Admin (SPA)
├── css/
│   └── styles.css        # Folha de estilos, utilitários, temas e animações
├── js/
│   ├── firebase-config.js # Configurações do Firebase (feira-8c4cf), Firestore e WhatsApp API
│   └── app.js            # Lógica da aplicação, vitrine, sacola, buscas e formulários
├── imagens/              # Banco de imagens e fotos locais da feira
└── README.md             # Documentação completa do projeto
```

---

## 🛠️ Tecnologias Utilizadas

- **Front-end**: HTML5 Semantic, Tailwind CSS, Vanilla JavaScript (ES6+)
- **Ícones & Tipografia**: Phosphor Icons, Google Fonts (Inter & Merriweather)
- **Backend & Database**: Firebase Cloud Firestore (NoSQL Relacional)
- **Armazenamento de Arquivos**: Firebase Storage
- **Comunicação Direta**: WhatsApp API (`https://wa.me/`)

---

## 📋 Projeto Acadêmico
- **Atividade Extensionista II** – Tecnologia Aplicada à Inclusão Digital
- **Curso**: Análise e Desenvolvimento de Sistemas
- **Região**: Itaiópolis - SC
