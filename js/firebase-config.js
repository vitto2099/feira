// Configuração do Firebase para a aplicação Conecta Feira
const firebaseConfig = {
  apiKey: "AIzaSyD_nrRBgDQfO8tubovqfeFGcMt349dbB0M",
  authDomain: "feira-8c4cf.firebaseapp.com",
  projectId: "feira-8c4cf",
  storageBucket: "feira-8c4cf.firebasestorage.app",
  messagingSenderId: "958589247119",
  appId: "1:958589247119:web:0a30f159a75c2794fedafa",
  measurementId: "G-RGP2FE5K6C"
};

// Inicializa o Firebase
if (typeof firebase !== 'undefined' && !firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const db = typeof firebase !== 'undefined' ? firebase.firestore() : null;
const storage = typeof firebase !== 'undefined' ? firebase.storage() : null;

/**
 * Sanitiza o número de telefone e garante o formato internacional para WhatsApp (55 + DDD + Número)
 * @param {string} telefone 
 * @returns {string} Telefone apenas com dígitos (ex: 5547999999999)
 */
function formatarTelefoneWhatsApp(telefone) {
  if (!telefone) return '';
  let limpo = telefone.replace(/\D/g, ''); // Remove caracteres não-numéricos
  // Se não começar com 55 (Brasil) e tiver 10 ou 11 dígitos, adiciona o 55
  if (!limpo.startsWith('55') && (limpo.length === 10 || limpo.length === 11)) {
    limpo = '55' + limpo;
  }
  return limpo;
}

/**
 * Gera um link oficial da API do WhatsApp com mensagem codificada
 * @param {Object} produto Dados do produto
 * @param {Object} produtor Dados do produtor
 * @returns {string} URL no formato https://wa.me/...
 */
function gerarLinkWhatsApp(produto, produtor) {
  const numTelefone = formatarTelefoneWhatsApp(produtor ? produtor.telefone : '');
  if (!numTelefone) return '#';

  const nomeProdutor = produtor ? produtor.nome : 'Produtor';
  const nomeProduto = produto ? produto.nome : 'Produto';
  const preco = produto && produto.preco ? `R$ ${parseFloat(produto.preco).toFixed(2)}` : '';
  const unidade = produto && produto.unidade ? `/${produto.unidade}` : '';

  let mensagem = `Olá, ${nomeProdutor}! Vi o seu produto *${nomeProduto}* ${preco}${unidade} no *Conecta Feira* e gostaria de encomendar!`;
  
  return `https://wa.me/${numTelefone}?text=${encodeURIComponent(mensagem)}`;
}

/**
 * Cadastra um Produtor na coleção 'produtores'
 */
async function cadastrarProdutor(produtorData, fileFoto) {
  try {
    let fotoUrl = 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&q=80&w=400';

    if (fileFoto && storage) {
      const storageRef = storage.ref(`fotos-produtores/${Date.now()}_${fileFoto.name}`);
      const snapshot = await storageRef.put(fileFoto);
      fotoUrl = await snapshot.ref.getDownloadURL();
    }

    const docRef = await db.collection('produtores').add({
      nome: produtorData.nome,
      comunidade: produtorData.comunidade,
      telefone: produtorData.telefone,
      historia: produtorData.historia || '',
      dias_feira: produtorData.dias_feira || 'Sábados',
      foto_url: fotoUrl,
      created_at: firebase.firestore.FieldValue.serverTimestamp()
    });

    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Erro ao cadastrar produtor:', error);
    throw error;
  }
}

/**
 * Cadastra um Produto na coleção 'produtos' apontando para o 'produtor_id' (Relacionamento N:1)
 */
async function cadastrarProduto(produtoData, fileFoto) {
  try {
    let fotoUrl = 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=400';

    if (fileFoto && storage) {
      const storageRef = storage.ref(`fotos-produtos/${Date.now()}_${fileFoto.name}`);
      const snapshot = await storageRef.put(fileFoto);
      fotoUrl = await snapshot.ref.getDownloadURL();
    }

    const docRef = await db.collection('produtos').add({
      produtor_id: produtoData.produtor_id, // Chave Estrangeira
      nome: produtoData.nome,
      preco: parseFloat(produtoData.preco),
      unidade: produtoData.unidade || 'un',
      categoria: produtoData.categoria || 'Geral',
      disponivel: produtoData.disponivel !== false,
      foto_url: fotoUrl,
      created_at: firebase.firestore.FieldValue.serverTimestamp()
    });

    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Erro ao cadastrar produto:', error);
    throw error;
  }
}

/**
 * Busca todos os produtores da coleção 'produtores'
 */
async function buscarProdutores() {
  try {
    if (!db) return [];
    const snapshot = await db.collection('produtores').get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Erro ao buscar produtores:', error);
    return [];
  }
}

/**
 * Realiza a consulta relacional (JOIN) entre a coleção 'produtos' e 'produtores'
 */
async function buscarProdutosComProdutores() {
  try {
    if (!db) return [];
    
    // Busca coleções de forma concorrente
    const [produtoresSnap, produtosSnap] = await Promise.all([
      db.collection('produtores').get(),
      db.collection('produtos').get()
    ]);

    const produtoresMap = {};
    produtoresSnap.docs.forEach(doc => {
      produtoresMap[doc.id] = { id: doc.id, ...doc.data() };
    });

    const produtosRelacionais = produtosSnap.docs.map(doc => {
      const prodData = doc.data();
      const produtorAssociado = produtoresMap[prodData.produtor_id] || null;
      return {
        id: doc.id,
        ...prodData,
        produtor: produtorAssociado
      };
    });

    return produtosRelacionais;
  } catch (error) {
    console.error('Erro ao buscar produtos relacionais:', error);
    return [];
  }
}
