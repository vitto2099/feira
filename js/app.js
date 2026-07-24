// Módulo Principal de Aplicação - Conecta Feira (Itaiópolis - SC)

// 1. DADOS DE DEMONSTRAÇÃO E ESTRUTURA BASE
const MOCK_DATA = {
    categories: [
        { id: 'hortalicas', name: 'Hortaliças e Verduras', icon: 'ph-leaf' },
        { id: 'frutas', name: 'Frutas da Estação', icon: 'ph-apple-logo' },
        { id: 'paes', name: 'Pães e Bolos Caseiros', icon: 'ph-cookie' },
        { id: 'queijos', name: 'Queijos e Embutidos', icon: 'ph-bowl-food' },
        { id: 'mel', name: 'Mel e Derivados', icon: 'ph-drop' },
        { id: 'geleias', name: 'Geleias e Conservas', icon: 'ph-jar' },
        { id: 'artesanato', name: 'Artesanato Local', icon: 'ph-paint-brush-broad' }
    ],
    producers: [
        {
            id: 'demo-1',
            name: "Sítio Orgânico Vale Verde",
            community: "Moema",
            photo: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&q=80&w=400",
            cover: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1200",
            history: "Cultivando verduras sem agrotóxicos há mais de 15 anos na comunidade de Moema. Família dedicada ao manejo sustentável do solo e preservação das nascentes.",
            phone: "5547999887766",
            instagram: "valeverde_itaiopolis",
            fair_days: "Quartas e Sábados",
            categories: ["hortalicas", "frutas"],
            products: [
                { name: "Alface Crespa Orgânica", category: "Hortaliças e Verduras", photo: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&q=80&w=300", preco: 4.50, unidade: "pé" },
                { name: "Morango Doce da Colônia", category: "Frutas da Estação", photo: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=300", preco: 12.00, unidade: "bandeja" }
            ]
        },
        {
            id: 'demo-2',
            name: "Apiário Iracema",
            community: "Iracema",
            photo: "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=400",
            cover: "https://images.unsplash.com/photo-1473973266408-ed4e27abdd4f?auto=format&fit=crop&q=80&w=1200",
            history: "Produção de mel silvestre puro e produtos apícolas de forma sustentável, preservando a flora nativa da região de Iracema.",
            phone: "5547988776655",
            instagram: "apiario_iracema",
            fair_days: "Sábados",
            categories: ["mel"],
            products: [
                { name: "Mel Silvestre 500g", category: "Mel e Derivados", photo: "https://images.unsplash.com/photo-1587049352847-4d4b12b1413e?auto=format&fit=crop&q=80&w=300", preco: 25.00, unidade: "pote" }
            ]
        }
    ]
};

// Extrair produtos globais
let ALL_PRODUCTS = [];
MOCK_DATA.producers.forEach(producer => {
    producer.products.forEach(product => {
        ALL_PRODUCTS.push({
            ...product,
            producerId: producer.id,
            producerName: producer.name,
            producerPhone: producer.phone
        });
    });
});

// 2. LÓGICA DA APLICAÇÃO (View Manager & UI)
const app = {
    currentProducer: null,
    
    init() {
        this.renderHomeCategories();
        this.renderProducersFilters();
        this.renderProducers(MOCK_DATA.producers);
        this.renderProducts(ALL_PRODUCTS);
        this.setupSearchListeners();
    },

    navigate(viewId) {
        document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
        const targetView = document.getElementById(`view-${viewId}`);
        if (targetView) {
            targetView.classList.add('active');
        }
        window.scrollTo(0, 0);

        if (viewId === 'admin-dashboard' && typeof carregarDropdownProdutoresAdmin === 'function') {
            carregarDropdownProdutoresAdmin();
        }
    },

    toggleMobileMenu() {
        const menu = document.getElementById('mobile-menu');
        if (menu) menu.classList.toggle('hidden');
    },

    renderHomeCategories() {
        const container = document.getElementById('home-categories');
        if (!container) return;
        let html = '';
        MOCK_DATA.categories.forEach(cat => {
            html += `
                <div onclick="app.navigate('products'); document.getElementById('search-products').value = '${cat.name}'; document.getElementById('search-products').dispatchEvent(new Event('input'));" 
                     class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center cursor-pointer hover-scale group">
                    <div class="bg-brand-beige w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-green transition">
                        <i class="ph ${cat.icon} text-3xl text-brand-green group-hover:text-white transition"></i>
                    </div>
                    <h3 class="font-bold text-gray-800 group-hover:text-brand-green transition">${cat.name}</h3>
                </div>
            `;
        });
        container.innerHTML = html;
    },

    renderProducersFilters() {
        const container = document.getElementById('producer-filters');
        if (!container) return;
        container.innerHTML = '';
        
        const btnAll = document.createElement('button');
        btnAll.className = 'px-4 py-2 rounded-full text-sm font-medium bg-brand-green text-white filter-btn transition';
        btnAll.innerText = 'Todos';
        btnAll.onclick = () => {
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.className = 'px-4 py-2 rounded-full text-sm font-medium bg-white text-gray-600 hover:bg-gray-100 filter-btn transition';
            });
            btnAll.className = 'px-4 py-2 rounded-full text-sm font-medium bg-brand-green text-white filter-btn transition';
            this.renderProducers(MOCK_DATA.producers);
        };
        container.appendChild(btnAll);

        MOCK_DATA.categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = 'px-4 py-2 rounded-full text-sm font-medium bg-white text-gray-600 hover:bg-gray-100 filter-btn transition';
            btn.innerText = cat.name;
            btn.onclick = () => {
                document.querySelectorAll('.filter-btn').forEach(b => {
                    b.className = 'px-4 py-2 rounded-full text-sm font-medium bg-white text-gray-600 hover:bg-gray-100 filter-btn transition';
                });
                btn.className = 'px-4 py-2 rounded-full text-sm font-medium bg-brand-green text-white filter-btn transition';
                this.filterProducersByCategory(cat.id);
            };
            container.appendChild(btn);
        });
    },

    renderProducers(data) {
        const container = document.getElementById('producers-grid');
        const noResults = document.getElementById('producers-no-results');
        if (!container) return;
        
        if (data.length === 0) {
            container.innerHTML = '';
            if (noResults) noResults.classList.remove('hidden');
            return;
        }
        
        if (noResults) noResults.classList.add('hidden');
        let html = '';
        
        data.forEach(p => {
            let tags = (p.categories || []).map(catId => {
                const cat = MOCK_DATA.categories.find(c => c.id === catId);
                return cat ? `<span class="bg-brand-beige text-brand-green text-xs px-2 py-1 rounded-md font-medium">${cat.name}</span>` : '';
            }).join(' ');

            html += `
                <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover-scale flex flex-col h-full">
                    <div class="h-40 overflow-hidden relative">
                        <img src="${p.cover || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200'}" alt="Capa" class="w-full h-full object-cover">
                        <div class="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/60 to-transparent"></div>
                        <img src="${p.photo || 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&q=80&w=400'}" alt="${p.name}" class="absolute -bottom-6 left-4 w-16 h-16 rounded-full border-2 border-white object-cover">
                    </div>
                    <div class="p-5 pt-8 flex-grow flex flex-col">
                        <h3 class="font-serif font-bold text-lg text-gray-900 leading-tight">${p.name}</h3>
                        <p class="text-sm text-brand-brown flex items-center mt-1 mb-3">
                            <i class="ph-fill ph-map-pin mr-1"></i> ${p.community}
                        </p>
                        <div class="flex flex-wrap gap-1 mb-4">
                            ${tags}
                        </div>
                        <div class="mt-auto">
                            <button onclick="app.openProfile('${p.id}')" class="w-full bg-gray-50 hover:bg-brand-green hover:text-white text-brand-green font-medium py-2 rounded-xl border border-gray-100 transition flex justify-center items-center">
                                Ver Perfil <i class="ph ph-arrow-right ml-2"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
    },

    renderProducts(data) {
        const container = document.getElementById('products-grid');
        const noResults = document.getElementById('products-no-results');
        if (!container) return;
        
        if (data.length === 0) {
            container.innerHTML = '';
            if (noResults) noResults.classList.remove('hidden');
            return;
        }
        
        if (noResults) noResults.classList.add('hidden');
        let html = '';
        
        data.forEach(p => {
            const waLink = p.waLink || (typeof gerarLinkWhatsApp === 'function' ? gerarLinkWhatsApp(p, { nome: p.producerName, telefone: p.producerPhone }) : `https://wa.me/${p.producerPhone || ''}`);
            html += `
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover-scale flex flex-col justify-between">
                    <div>
                        <div class="h-32 md:h-40 bg-gray-100 overflow-hidden relative">
                            <img src="${p.photo || p.foto_url}" alt="${p.name}" class="w-full h-full object-cover">
                            ${p.preco ? `<span class="absolute bottom-2 right-2 bg-emerald-700 text-white text-xs font-bold px-2 py-1 rounded shadow">R$ ${parseFloat(p.preco).toFixed(2)}${p.unidade ? '/' + p.unidade : ''}</span>` : ''}
                        </div>
                        <div class="p-4">
                            <span class="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1 block">${p.category}</span>
                            <h3 class="font-bold text-gray-800 leading-tight mb-2 text-sm md:text-base">${p.name}</h3>
                            <p class="text-xs text-brand-brown flex items-center cursor-pointer hover:underline mb-3" onclick="app.openProfile('${p.producerId}')">
                                <i class="ph-fill ph-user mr-1"></i> ${p.producerName}
                            </p>
                        </div>
                    </div>
                    <div class="px-4 pb-4 space-y-2">
                        <button onclick="adicionarAoCarrinho('${p.name.replace(/'/g, "\\'")}', '${p.producerId}', '${(p.producerName||'').replace(/'/g, "\\'")}', '${p.producerPhone||''}', ${p.preco || 0}, '${p.unidade || 'un'}', '${p.photo || p.foto_url}')" class="w-full bg-brand-beige hover:bg-stone-200 text-brand-green text-xs font-bold py-2 px-3 rounded-lg flex items-center justify-center transition border border-emerald-200 shadow-xs">
                            <i class="ph-fill ph-plus-circle text-base mr-1.5"></i> Adicionar à Sacola
                        </button>
                        <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 px-3 rounded-lg flex items-center justify-center transition shadow-sm">
                            <i class="ph-fill ph-whatsapp-logo text-lg mr-1.5"></i> Encomendar no WhatsApp
                        </a>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
    },

    openProfile(id) {
        const producer = MOCK_DATA.producers.find(p => String(p.id) === String(id));
        if (!producer) return;
        
        this.currentProducer = producer;

        document.getElementById('profile-header-img').style.backgroundImage = `url('${producer.cover || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200'}')`;
        document.getElementById('profile-avatar').src = producer.photo || 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&q=80&w=400';
        document.getElementById('profile-name').innerText = producer.name;
        document.getElementById('profile-community').innerHTML = `<i class="ph-fill ph-map-pin mr-1"></i> ${producer.community}`;
        document.getElementById('profile-history').innerText = producer.history;
        document.getElementById('profile-days').innerText = producer.fair_days || 'Sábados';
        
        document.getElementById('profile-whatsapp').href = `https://wa.me/${producer.phone}`;
        document.getElementById('profile-instagram').href = `https://instagram.com/${producer.instagram || 'conectafeira'}`;

        const prodContainer = document.getElementById('profile-products-grid');
        let html = '';
        (producer.products || []).forEach(p => {
            const linkWa = p.waLink || (typeof gerarLinkWhatsApp === 'function' ? gerarLinkWhatsApp(p, producer) : `https://wa.me/${producer.phone}`);
            html += `
                <div class="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition flex flex-col justify-between">
                    <div>
                        <img src="${p.photo}" class="h-28 w-full object-cover">
                        <div class="p-3">
                            <h4 class="font-bold text-sm text-gray-800 leading-tight">${p.name}</h4>
                            <span class="text-xs text-gray-500 mb-1 block">${p.category}</span>
                            ${p.preco ? `<span class="text-xs font-bold text-emerald-700">R$ ${parseFloat(p.preco).toFixed(2)}${p.unidade ? '/' + p.unidade : ''}</span>` : ''}
                        </div>
                    </div>
                    <div class="p-3 pt-0 space-y-1.5">
                        <button onclick="adicionarAoCarrinho('${p.name.replace(/'/g, "\\'")}', '${producer.id}', '${(producer.name||'').replace(/'/g, "\\'")}', '${producer.phone||''}', ${p.preco || 0}, '${p.unidade || 'un'}', '${p.photo}')" class="w-full bg-brand-beige hover:bg-stone-200 text-brand-green text-[11px] font-bold py-1 px-2 rounded flex items-center justify-center transition border border-emerald-200">
                            <i class="ph-fill ph-plus-circle mr-1"></i> + Sacola
                        </button>
                        <a href="${linkWa}" target="_blank" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold py-1.5 px-2 rounded flex items-center justify-center transition">
                            <i class="ph-fill ph-whatsapp-logo text-sm mr-1"></i> Pedir
                        </a>
                    </div>
                </div>
            `;
        });
        prodContainer.innerHTML = html;

        this.navigate('profile');
    },

    setupSearchListeners() {
        const searchProducers = document.getElementById('search-producers');
        if (searchProducers) {
            searchProducers.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase();
                const filtered = MOCK_DATA.producers.filter(p => {
                    const inName = p.name.toLowerCase().includes(term);
                    const inCommunity = p.community.toLowerCase().includes(term);
                    const inProducts = (p.products || []).some(prod => prod.name.toLowerCase().includes(term));
                    return inName || inCommunity || inProducts;
                });
                this.renderProducers(filtered);
            });
        }

        const searchProducts = document.getElementById('search-products');
        if (searchProducts) {
            searchProducts.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase();
                const filtered = ALL_PRODUCTS.filter(p => {
                    const inName = p.name.toLowerCase().includes(term);
                    const inCategory = p.category.toLowerCase().includes(term);
                    const inProducer = p.producerName.toLowerCase().includes(term);
                    return inName || inCategory || inProducer;
                });
                this.renderProducts(filtered);
            });
        }
    },

    filterProducersByCategory(categoryId) {
        const filtered = MOCK_DATA.producers.filter(p => (p.categories || []).includes(categoryId));
        this.renderProducers(filtered);
    },

    simulateLogin() {
        const btn = document.querySelector('#view-admin-login button[type="submit"]');
        if (!btn) return;
        const originalText = btn.innerText;
        btn.innerHTML = '<i class="ph-fill ph-spinner animate-spin"></i> Autenticando...';
        
        setTimeout(() => {
            this.navigate('admin-dashboard');
            btn.innerText = originalText;
        }, 800);
    }
};

// 3. BUSCA E SINCRONIZAÇÃO COM FIRESTORE
async function carregarDadosDoFirebase() {
    try {
        if (typeof buscarProdutosComProdutores !== 'function') return;

        const produtoresFirebase = await buscarProdutores();
        const produtosFirebase = await buscarProdutosComProdutores();

        if (produtoresFirebase && produtoresFirebase.length > 0) {
            const idsExistentes = new Set(MOCK_DATA.producers.map(p => String(p.id)));

            produtoresFirebase.forEach(p => {
                if (!idsExistentes.has(String(p.id))) {
                    const formatado = {
                        id: String(p.id),
                        name: p.nome,
                        community: p.comunidade,
                        phone: formatarTelefoneWhatsApp(p.telefone),
                        history: p.historia || 'Produtor cadastrado via Painel Administrativo.',
                        fair_days: p.dias_feira || 'Sábados',
                        photo: p.foto_url || 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&q=80&w=400',
                        cover: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200',
                        instagram: 'conectafeira',
                        categories: ['hortalicas'],
                        products: []
                    };
                    MOCK_DATA.producers.unshift(formatado);
                }
            });
        }

        if (produtosFirebase && produtosFirebase.length > 0) {
            const idsProdutosExistentes = new Set(ALL_PRODUCTS.map(p => String(p.id)));

            produtosFirebase.forEach(prod => {
                if (!idsProdutosExistentes.has(String(prod.id))) {
                    const produtor = prod.produtor || {};
                    const linkWa = gerarLinkWhatsApp(prod, produtor);
                    
                    const prodObj = {
                        id: String(prod.id),
                        name: prod.nome,
                        category: prod.categoria || 'Geral',
                        photo: prod.foto_url || 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=400',
                        preco: prod.preco,
                        unidade: prod.unidade,
                        producerId: String(prod.produtor_id),
                        producerName: produtor.nome || 'Produtor Rural',
                        producerPhone: formatarTelefoneWhatsApp(produtor.telefone),
                        waLink: linkWa
                    };

                    ALL_PRODUCTS.unshift(prodObj);

                    const produtorEncontrado = MOCK_DATA.producers.find(p => String(p.id) === String(prod.produtor_id));
                    if (produtorEncontrado) {
                        const jaExiste = produtorEncontrado.products.some(p => p.name === prodObj.name);
                        if (!jaExiste) {
                            produtorEncontrado.products.unshift(prodObj);
                        }
                    }
                }
            });
        }

        if (app && typeof app.renderProducts === 'function') {
            app.renderProducts(ALL_PRODUCTS);
        }
        if (app && typeof app.renderProducers === 'function') {
            app.renderProducers(MOCK_DATA.producers);
        }
    } catch (err) {
        console.error('Erro ao buscar dados do Firebase:', err);
    }
}

// 4. MÚLTIPLAS ABAS E EVENTOS DO PAINEL ADMIN INTEGRADO
function trocarAbaAdmin(aba) {
    const secProdutores = document.getElementById('sec-admin-produtores');
    const secProdutos = document.getElementById('sec-admin-produtos');
    const tabProdutoresBtn = document.getElementById('tab-admin-produtores-btn');
    const tabProdutosBtn = document.getElementById('tab-admin-produtos-btn');

    if (!secProdutores || !secProdutos) return;

    if (aba === 'produtores') {
        secProdutores.classList.remove('hidden');
        secProdutos.classList.add('hidden');
        tabProdutoresBtn.className = 'pb-3 border-b-2 border-brand-green text-brand-green font-bold px-4 cursor-pointer';
        tabProdutosBtn.className = 'pb-3 border-b-2 border-transparent text-gray-500 font-semibold hover:text-gray-700 px-4 cursor-pointer';
    } else {
        secProdutores.classList.add('hidden');
        secProdutos.classList.remove('hidden');
        tabProdutosBtn.className = 'pb-3 border-b-2 border-brand-green text-brand-green font-bold px-4 cursor-pointer';
        tabProdutoresBtn.className = 'pb-3 border-b-2 border-transparent text-gray-500 font-semibold hover:text-gray-700 px-4 cursor-pointer';
        carregarDropdownProdutoresAdmin();
    }
}

function exibirMensagemAdmin(texto, tipo = 'sucesso') {
    const msg = document.getElementById('mensagem-admin');
    if (!msg) return;
    msg.classList.remove('hidden', 'bg-green-100', 'text-green-800', 'bg-red-100', 'text-red-800');
    if (tipo === 'sucesso') {
        msg.classList.add('bg-green-100', 'text-green-800');
    } else {
        msg.classList.add('bg-red-100', 'text-red-800');
    }
    msg.innerText = texto;
}

async function carregarDropdownProdutoresAdmin() {
    const select = document.getElementById('select-admin-produtor');
    if (!select) return;
    select.innerHTML = '<option value="">Carregando produtores do Firebase...</option>';

    try {
        const produtores = await buscarProdutores();
        if (produtores.length === 0) {
            select.innerHTML = '<option value="">Nenhum produtor cadastrado no Firebase. Cadastre na Aba 1 primeiro.</option>';
            return;
        }

        select.innerHTML = '<option value="">-- Selecione o Produtor Responsável --</option>';
        produtores.forEach(p => {
            const opt = document.createElement('option');
            opt.value = p.id;
            opt.innerText = `${p.nome} (${p.comunidade || 'Sem localidade'})`;
            select.appendChild(opt);
        });
    } catch (err) {
        console.error(err);
        select.innerHTML = '<option value="">Erro ao carregar produtores do Firebase.</option>';
    }
}

// Inicialização de Listeners e App ao carregar o DOM
document.addEventListener('DOMContentLoaded', () => {
    app.init();
    carregarDadosDoFirebase();

    const mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => app.toggleMobileMenu());
    }

    const formProdutor = document.getElementById('form-admin-produtor');
    if (formProdutor) {
        formProdutor.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('btn-admin-salvar-produtor');
            btn.innerText = 'Salvando no Firebase...';
            btn.disabled = true;

            try {
                const fileInput = document.getElementById('admin-foto-produtor-file');
                const file = fileInput.files.length > 0 ? fileInput.files[0] : null;

                const dadosProdutor = {
                    nome: document.getElementById('admin-nome-produtor').value,
                    comunidade: document.getElementById('admin-comunidade').value,
                    telefone: document.getElementById('admin-telefone').value,
                    historia: document.getElementById('admin-historia').value
                };

                await cadastrarProdutor(dadosProdutor, file);
                exibirMensagemAdmin('Produtor cadastrado com sucesso no Firebase!', 'sucesso');
                formProdutor.reset();
                await carregarDadosDoFirebase();
            } catch (err) {
                console.error(err);
                exibirMensagemAdmin('Erro ao cadastrar produtor. Verifique as regras do seu Firebase.', 'erro');
            } finally {
                btn.innerText = 'Salvar Produtor no Firebase';
                btn.disabled = false;
            }
        });
    }

    const formProduto = document.getElementById('form-admin-produto');
    if (formProduto) {
        formProduto.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('btn-admin-salvar-produto');
            btn.innerText = 'Viculando produto ao produtor...';
            btn.disabled = true;

            try {
                const produtorId = document.getElementById('select-admin-produtor').value;
                if (!produtorId) {
                    alert('Por favor, selecione o produtor responsável!');
                    return;
                }

                const fileInput = document.getElementById('admin-foto-produto-file');
                const file = fileInput.files.length > 0 ? fileInput.files[0] : null;

                const dadosProduto = {
                    produtor_id: produtorId,
                    nome: document.getElementById('admin-nome-produto').value,
                    preco: document.getElementById('admin-preco').value,
                    unidade: document.getElementById('admin-unidade').value,
                    categoria: document.getElementById('admin-categoria').value
                };

                await cadastrarProduto(dadosProduto, file);
                exibirMensagemAdmin('Produto publicado e vinculado ao produtor com sucesso!', 'sucesso');
                formProduto.reset();
                await carregarDadosDoFirebase();
            } catch (err) {
                console.error(err);
                exibirMensagemAdmin('Erro ao cadastrar produto no Firebase.', 'erro');
            } finally {
                btn.innerText = 'Publicar Produto & Vincular ao Produtor';
                btn.disabled = false;
            }
        });
    }

    // Inicializar contadores da sacola ao carregar
    atualizarContadoresCarrinho();
});

// ==========================================
// 5. SISTEMA DE SACOLA DE ENCOMENDAS (CART & WHATSAPP GENERATOR)
// ==========================================
let CART_ITEMS = JSON.parse(localStorage.getItem('conecta_cart_items') || '[]');

function salvarCartLocalStorage() {
    localStorage.setItem('conecta_cart_items', JSON.stringify(CART_ITEMS));
}

function adicionarAoCarrinho(nome, produtorId, produtorNome, produtorTelefone, preco, unidade, foto) {
    const itemExistente = CART_ITEMS.find(item => item.nome === nome && item.produtorId === produtorId);
    
    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        CART_ITEMS.push({
            id: 'cart_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
            nome: nome,
            produtorId: produtorId,
            produtorNome: produtorNome || 'Produtor',
            produtorTelefone: produtorTelefone || '',
            preco: parseFloat(preco) || 0,
            unidade: unidade || 'un',
            foto: foto || 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=400',
            quantidade: 1
        });
    }

    salvarCartLocalStorage();
    atualizarContadoresCarrinho();
    exibirToastAdicionado(nome);
}

function alterarQuantidadeCarrinho(idItem, delta) {
    const item = CART_ITEMS.find(i => i.id === idItem);
    if (!item) return;

    item.quantidade += delta;
    if (item.quantidade <= 0) {
        CART_ITEMS = CART_ITEMS.filter(i => i.id !== idItem);
    }
    
    salvarCartLocalStorage();
    renderizarCarrinho();
}

function removerDoCarrinho(idItem) {
    CART_ITEMS = CART_ITEMS.filter(i => i.id !== idItem);
    salvarCartLocalStorage();
    renderizarCarrinho();
}

function toggleCartDrawer(abrir) {
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('cart-drawer-backdrop');
    if (!drawer || !backdrop) return;

    if (abrir) {
        renderizarCarrinho();
        backdrop.classList.remove('hidden');
        drawer.classList.add('open');
    } else {
        drawer.classList.remove('open');
        setTimeout(() => backdrop.classList.add('hidden'), 300);
    }
}

function atualizarContadoresCarrinho() {
    const totalCount = CART_ITEMS.reduce((sum, i) => sum + i.quantidade, 0);
    const navCount = document.getElementById('cart-nav-count');
    const floatCount = document.getElementById('cart-floating-count');

    if (navCount) navCount.innerText = totalCount;
    if (floatCount) floatCount.innerText = totalCount;
}

function renderizarCarrinho() {
    atualizarContadoresCarrinho();
    const container = document.getElementById('cart-items-container');
    const totalPriceEl = document.getElementById('cart-total-price');
    if (!container) return;

    if (CART_ITEMS.length === 0) {
        container.innerHTML = `
            <div class="text-center py-10 px-4">
                <i class="ph-fill ph-shopping-bag text-5xl text-stone-300 mb-3 block"></i>
                <h4 class="font-bold text-stone-700 text-base">Sua sacola está vazia</h4>
                <p class="text-xs text-stone-500 mt-1">Navegue pelos produtos da feira e adicione itens para montar sua encomenda.</p>
            </div>
        `;
        if (totalPriceEl) totalPriceEl.innerText = 'R$ 0,00';
        return;
    }

    // Agrupar itens por Produtor
    const gruposProdutores = {};
    CART_ITEMS.forEach(item => {
        if (!gruposProdutores[item.produtorId]) {
            gruposProdutores[item.produtorId] = {
                produtorNome: item.produtorNome,
                produtorTelefone: item.produtorTelefone,
                itens: []
            };
        }
        gruposProdutores[item.produtorId].itens.push(item);
    });

    let html = '';
    let totalGeral = 0;

    Object.keys(gruposProdutores).forEach(prodId => {
        const grupo = gruposProdutores[prodId];
        let subtotalGrupo = 0;

        html += `
            <div class="bg-stone-50 rounded-xl p-3.5 border border-stone-200">
                <div class="flex justify-between items-center pb-2 mb-3 border-b border-stone-200">
                    <span class="font-bold text-xs text-brand-green flex items-center">
                        <i class="ph-fill ph-user mr-1"></i> ${grupo.produtorNome}
                    </span>
                    <span class="text-[10px] text-stone-500 uppercase font-semibold">Produtor</span>
                </div>
                <div class="space-y-3">
        `;

        grupo.itens.forEach(item => {
            const subtotalItem = item.preco * item.quantidade;
            subtotalGrupo += subtotalItem;
            totalGeral += subtotalItem;

            html += `
                <div class="flex items-center justify-between bg-white p-2.5 rounded-lg border border-stone-100 shadow-sm">
                    <img src="${item.foto}" class="w-12 h-12 rounded-lg object-cover bg-stone-100 mr-3">
                    <div class="flex-1 min-w-0 mr-2">
                        <h5 class="font-bold text-xs text-stone-800 truncate">${item.nome}</h5>
                        <span class="text-[11px] text-stone-500">${item.preco > 0 ? 'R$ ' + item.preco.toFixed(2) + '/' + item.unidade : 'Preço na feira'}</span>
                    </div>
                    <div class="flex items-center space-x-2">
                        <div class="flex items-center border border-stone-300 rounded-lg overflow-hidden bg-stone-50">
                            <button onclick="alterarQuantidadeCarrinho('${item.id}', -1)" class="px-2 py-0.5 text-xs text-stone-600 hover:bg-stone-200 font-bold">-</button>
                            <span class="px-2 py-0.5 text-xs font-bold text-stone-800">${item.quantidade}</span>
                            <button onclick="alterarQuantidadeCarrinho('${item.id}', 1)" class="px-2 py-0.5 text-xs text-stone-600 hover:bg-stone-200 font-bold">+</button>
                        </div>
                        <button onclick="removerDoCarrinho('${item.id}')" class="text-stone-400 hover:text-red-600 p-1 text-sm">
                            <i class="ph ph-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        });

        html += `
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
    if (totalPriceEl) totalPriceEl.innerText = `R$ ${totalGeral.toFixed(2)}`;
}

function enviarPedidoCartWhatsApp() {
    if (CART_ITEMS.length === 0) {
        alert('Sua sacola está vazia! Adicione produtos antes de enviar a mensagem.');
        return;
    }

    // Coletar dúvidas marcadas
    const duvidas = [];
    document.querySelectorAll('.cart-question-check:checked').forEach(chk => {
        duvidas.push(chk.value);
    });

    // Coletar nota personalizada
    const noteEl = document.getElementById('cart-custom-note');
    const notaAdicional = noteEl ? noteEl.value.trim() : '';

    // Agrupar por produtor e enviar a mensagem para o primeiro produtor (ou principal)
    const gruposProdutores = {};
    CART_ITEMS.forEach(item => {
        if (!gruposProdutores[item.produtorId]) {
            gruposProdutores[item.produtorId] = {
                produtorNome: item.produtorNome,
                produtorTelefone: item.produtorTelefone,
                itens: []
            };
        }
        gruposProdutores[item.produtorId].itens.push(item);
    });

    const produtorIds = Object.keys(gruposProdutores);
    const produtorAlvo = gruposProdutores[produtorIds[0]];
    const telefoneDestino = typeof formatarTelefoneWhatsApp === 'function' ? formatarTelefoneWhatsApp(produtorAlvo.produtorTelefone) : produtorAlvo.produtorTelefone;

    if (!telefoneDestino) {
        alert('Telefone do produtor não cadastrado.');
        return;
    }

    let mensagem = `Olá, *${produtorAlvo.produtorNome}*! Vi seu perfil no *Conecta Feira - Itaiópolis* e montei meu pedido:\n\n`;
    mensagem += `🛒 *ITENS SELECIONADOS:*\n`;

    let totalEstimado = 0;
    produtorAlvo.itens.forEach(item => {
        const subtotal = item.preco * item.quantidade;
        totalEstimado += subtotal;
        mensagem += `• ${item.quantidade}x *${item.nome}* (${item.preco > 0 ? 'R$ ' + item.preco.toFixed(2) + '/' + item.unidade : 'A consultar'})\n`;
    });

    if (totalEstimado > 0) {
        mensagem += `\n💰 *Total estimado:* R$ ${totalEstimado.toFixed(2)}\n`;
    }

    if (duvidas.length > 0) {
        mensagem += `\n❓ *TENHO ALGUMAS DÚVIDAS:*\n`;
        duvidas.forEach(d => {
            mensagem += `• ${d}\n`;
        });
    }

    if (notaAdicional) {
        mensagem += `\n📝 *Observação:* ${notaAdicional}\n`;
    }

    mensagem += `\nGostaria de confirmar a encomenda!`;

    const urlWa = `https://wa.me/${telefoneDestino}?text=${encodeURIComponent(mensagem)}`;
    window.open(urlWa, '_blank');
}

function exibirToastAdicionado(nomeProduto) {
    const toast = document.createElement('div');
    toast.className = 'cart-toast';
    toast.innerHTML = `<i class="ph-fill ph-check-circle mr-2 text-brand-lightGreen"></i> <strong>${nomeProduto}</strong> adicionado à sacola!`;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}
