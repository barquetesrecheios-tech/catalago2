import React, { useState, useEffect } from 'react';
import { ShoppingCart, MessageCircle, Star, Info, Play, X, Award, MapPin, Package, Truck, CheckCircle, Clock, Download, Wifi, WifiOff, Menu, User, Search, Heart } from 'lucide-react';

const CatalogoBarquetes = () => {
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [videoAberto, setVideoAberto] = useState(false);
  const [modoEdicao, setModoEdicao] = useState(false);
  const [carrinho, setCarrinho] = useState([]);
  const [checkoutAberto, setCheckoutAberto] = useState(false);
  const [receitasAberto, setReceitasAberto] = useState(false);
  const [mostrarInstalarPWA, setMostrarInstalarPWA] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [appInstalado, setAppInstalado] = useState(false);
  const [loginRevendaAberto, setLoginRevendaAberto] = useState(false);
  const [cnpjInput, setCnpjInput] = useState('');
  const [senhaInput, setSenhaInput] = useState('');
  const [isRevenda, setIsRevenda] = useState(false);
  const [comboAberto, setComboAberto] = useState(false);
  const [produtosCombo, setProdutosCombo] = useState([]);
  const [descontoCombo] = useState(15); // 15% de desconto no combo
  const [etapaCheckout, setEtapaCheckout] = useState('carrinho'); // carrinho, sugestoes, pagamento, confirmacao
  const [metodoPagamento, setMetodoPagamento] = useState(null);
  const [embalagemReforcada, setEmbalagemReforcada] = useState(false);
  const [precoEmbalagemReforcada] = useState(5.00); // R$ 5,00 por embalagem reforçada
  const [tipoEntrega, setTipoEntrega] = useState('entrega'); // 'entrega' ou 'retirada'
  const [valorFrete, setValorFrete] = useState(10.00); // R$ 10,00 frete padrão
  const enderecoFabrica = "Rua das Barquetes, 123 - Distrito Industrial - Uberlândia/MG";
  const [pagamentoAberto, setPagamentoAberto] = useState(false);
  const [pixQRCode, setPixQRCode] = useState(null);
  const [pixCopiaECola, setPixCopiaECola] = useState(null);
  const [menuMobileAberto, setMenuMobileAberto] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Logo padrão (base64 ou URL da logo que você enviou)
  const logoDefault = logoUrl || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 200'%3E%3Ctext x='20' y='80' font-family='Arial Black' font-size='50' fill='%23f97316'%3EBarquetes%3C/text%3E%3Ctext x='60' y='150' font-family='Impact' font-size='80' fill='%23991b1b'%3EMAIS%3C/text%3E%3Ctext x='220' y='150' font-family='Impact' font-size='80' fill='%23f59e0b'%3E%2B%3C/text%3E%3Ctext x='280' y='150' font-family='Impact' font-size='80' fill='%23991b1b'%3ESabor%3C/text%3E%3C/svg%3E";

  // Detectar scroll para header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const [dadosCliente, setDadosCliente] = useState({
    nome: '',
    telefone: '',
    email: '',
    cep: '',
    endereco: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: '',
    observacoes: ''
  });
  const [cupomAplicado, setCupomAplicado] = useState(null);
  const [cupomInput, setCupomInput] = useState('');
  const [logoUrl, setLogoUrl] = useState(null);
  const [videoUrl, setVideoUrl] = useState(null);
  const [pedidoAtual, setPedidoAtual] = useState(null);
  const [mostrarPagamento, setMostrarPagamento] = useState(false);
  const [acompanhamentoAberto, setAcompanhamentoAberto] = useState(false);
  const [pedidos, setPedidos] = useState([]);

  const whatsappNumero = "5534992581415";
  const nomeLoja = "Barquetes Mais Sabor";
  const cidade = "Uberlândia - MG";

  const cuponsValidos = {
    'BEMVINDO10': { desconto: 10, tipo: 'porcentagem', descricao: '10% de desconto' },
    'PRIMEIRA20': { desconto: 20, tipo: 'porcentagem', descricao: '20% OFF primeira compra' },
    'FRETE5': { desconto: 5, tipo: 'valor', descricao: 'R$ 5,00 de desconto' },
    'VIP15': { desconto: 15, tipo: 'porcentagem', descricao: '15% de desconto VIP' }
  };

  const receitasRecheio = [
    {
      id: 1,
      nome: "Patê de Frango Cremoso",
      categoria: "Salgado",
      tempo: "30 min",
      rendimento: "20 barquetes",
      ingredientes: [
        "500g de peito de frango cozido e desfiado",
        "200g de cream cheese",
        "100g de maionese",
        "1 cebola pequena picada",
        "2 dentes de alho",
        "Sal e pimenta a gosto",
        "Cheiro verde"
      ],
      modoPreparo: [
        "Refogue a cebola e o alho",
        "Adicione o frango desfiado",
        "Misture o cream cheese e a maionese",
        "Tempere com sal, pimenta e cheiro verde",
        "Leve à geladeira por 1 hora",
        "Recheie as barquetes na hora de servir"
      ]
    },
    {
      id: 2,
      nome: "Brigadeiro Gourmet",
      categoria: "Doce",
      tempo: "20 min",
      rendimento: "25 tartaletes",
      ingredientes: [
        "1 lata de leite condensado",
        "3 colheres de sopa de chocolate em pó",
        "1 colher de sopa de manteiga",
        "Chocolate granulado para decorar"
      ],
      modoPreparo: [
        "Misture todos os ingredientes em uma panela",
        "Cozinhe em fogo baixo mexendo sempre",
        "Deixe esfriar completamente",
        "Recheie as tartaletes",
        "Decore com granulado",
        "Sirva gelado"
      ]
    },
    {
      id: 3,
      nome: "Salpicão Tradicional",
      categoria: "Salgado",
      tempo: "40 min",
      rendimento: "30 barquetes",
      ingredientes: [
        "500g de peito de frango cozido e desfiado",
        "200g de cenoura ralada",
        "1 lata de milho verde",
        "1 lata de ervilha",
        "200g de batata palha",
        "300g de maionese",
        "Sal a gosto"
      ],
      modoPreparo: [
        "Misture o frango desfiado com todos os vegetais",
        "Adicione a maionese e misture bem",
        "Tempere com sal",
        "Leve à geladeira por 2 horas",
        "Na hora de servir, adicione a batata palha",
        "Recheie as barquetes"
      ]
    },
    {
      id: 4,
      nome: "Mousse de Limão",
      categoria: "Doce",
      tempo: "15 min + geladeira",
      rendimento: "20 tartaletes",
      ingredientes: [
        "1 lata de leite condensado",
        "1 lata de creme de leite",
        "Suco de 3 limões",
        "Raspas de limão para decorar"
      ],
      modoPreparo: [
        "Bata todos os ingredientes no liquidificador",
        "Leve à geladeira por 4 horas",
        "Recheie as tartaletes geladas",
        "Decore com raspas de limão",
        "Sirva imediatamente"
      ]
    },
    {
      id: 5,
      nome: "Camarão ao Alho",
      categoria: "Salgado",
      tempo: "25 min",
      rendimento: "15 barquetes",
      ingredientes: [
        "300g de camarão limpo",
        "4 dentes de alho picados",
        "100g de cream cheese",
        "2 colheres de azeite",
        "Sal, pimenta e cheiro verde",
        "Suco de 1 limão"
      ],
      modoPreparo: [
        "Refogue o alho no azeite",
        "Adicione os camarões e tempere",
        "Cozinhe por 5 minutos",
        "Deixe esfriar e pique os camarões",
        "Misture com cream cheese",
        "Recheie as barquetes na hora"
      ]
    },
    {
      id: 6,
      nome: "Mousse de Chocolate",
      categoria: "Doce",
      tempo: "20 min + geladeira",
      rendimento: "25 tartaletes",
      ingredientes: [
        "200g de chocolate meio amargo",
        "1 lata de creme de leite",
        "3 colheres de açúcar",
        "2 claras em neve"
      ],
      modoPreparo: [
        "Derreta o chocolate em banho-maria",
        "Misture o creme de leite",
        "Adicione as claras em neve delicadamente",
        "Leve à geladeira por 3 horas",
        "Recheie as tartaletes",
        "Decore com raspas de chocolate"
      ]
    }
  ];

  const produtosBase = [
    {
      id: 1,
      nome: "Barquete Tradicional",
      sabor: "Tradicional",
      tipo: "Barquete",
      peso: "200g",
      unidades: "45 unidades",
      preco: "R$ 35,00",
      precoRevenda: "R$ 28,00",
      imagens: [
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
        "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
        "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400",
        "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400",
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400"
      ],
      imagemAtual: 0,
      classificacao: 5,
      descricao: "Barquete artesanal tradicional, super crocante! Perfeita para recheios salgados e doces.",
      sugestoes: ["Patê de frango", "Cream cheese", "Salpicão", "Camarão", "Brigadeiro", "Mousse"],
      diferenciais: ["Ingredientes Premium", "Receita Artesanal", "Crocância Garantida"]
    },
    {
      id: 2,
      nome: "Barquete Queijo",
      sabor: "Queijo",
      tipo: "Barquete",
      peso: "200g",
      unidades: "45 unidades",
      preco: "R$ 38,00",
      precoRevenda: "R$ 30,00",
      imagens: [
        "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400",
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
        "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400",
        "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400"
      ],
      imagemAtual: 0,
      classificacao: 5,
      descricao: "Massa folhada com delicioso sabor de queijo. Ideal para recheios salgados sofisticados!",
      sugestoes: ["Patê de atum", "Frango", "Carne seca", "Bacalhau", "Queijos especiais", "Requeijão"],
      diferenciais: ["Sabor Exclusivo", "Ingredientes Premium", "Crocância Garantida"]
    },
    {
      id: 3,
      nome: "Barquete Ervas Finas",
      sabor: "Ervas Finas",
      tipo: "Barquete",
      peso: "200g",
      unidades: "45 unidades",
      preco: "R$ 38,00",
      precoRevenda: "R$ 30,00",
      imagens: [
        "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
        "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400",
        "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400",
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400"
      ],
      imagemAtual: 0,
      classificacao: 5,
      descricao: "Com blend especial de ervas finas. Sofisticação e sabor em cada mordida!",
      sugestoes: ["Patê de legumes", "Cream cheese", "Cogumelos", "Salmão", "Queijos finos", "Ricota"],
      diferenciais: ["Sabor Gourmet", "Receita Artesanal", "Ingredientes Premium"]
    },
    {
      id: 4,
      nome: "Barquete Pizza",
      sabor: "Pizza",
      tipo: "Barquete",
      peso: "200g",
      unidades: "45 unidades",
      preco: "R$ 38,00",
      precoRevenda: "R$ 30,00",
      imagens: [
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
        "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
        "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400",
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
        "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400"
      ],
      imagemAtual: 0,
      classificacao: 5,
      descricao: "Sabor irresistível de pizza! Perfeita para festas e eventos descontraídos!",
      sugestoes: ["Frango catupiry", "Calabresa", "Presunto e queijo", "Atum", "Lombo canadense", "Milho"],
      diferenciais: ["Sabor Italiano", "Ingredientes Premium", "Crocância Garantida"]
    },
    {
      id: 5,
      nome: "Barquete Bacon",
      sabor: "Bacon",
      tipo: "Barquete",
      peso: "200g",
      unidades: "45 unidades",
      preco: "R$ 38,00",
      precoRevenda: "R$ 30,00",
      imagens: [
        "https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=400",
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
        "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
        "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400",
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400"
      ],
      imagemAtual: 0,
      classificacao: 5,
      descricao: "Sabor defumado e marcante de bacon! Sucesso absoluto em qualquer festa!",
      sugestoes: ["Cream cheese", "Frango desfiado", "Cheddar", "Cebola caramelizada", "Cogumelos", "Ovos"],
      diferenciais: ["Sabor Defumado", "Ingredientes Premium", "Crocância Garantida"]
    },
    {
      id: 6,
      nome: "Barquete Pimenta",
      sabor: "Pimenta",
      tipo: "Barquete",
      peso: "200g",
      unidades: "45 unidades",
      preco: "R$ 38,00",
      precoRevenda: "R$ 30,00",
      imagens: [
        "https://images.unsplash.com/photo-1578663248364-bd0bfe0d99b0?w=400",
        "https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=400",
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
        "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
        "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400"
      ],
      imagemAtual: 0,
      classificacao: 5,
      descricao: "Com toque picante! Para quem gosta de sabores intensos e marcantes!",
      sugestoes: ["Patê picante", "Carne moída", "Frango apimentado", "Camarão", "Cream cheese", "Guacamole"],
      diferenciais: ["Sabor Picante", "Ingredientes Premium", "Crocância Garantida"]
    },
    {
      id: 7,
      nome: "Tartalete Tradicional",
      sabor: "Tradicional",
      tipo: "Tartalete",
      peso: "200g",
      unidades: "45 unidades",
      preco: "R$ 40,00",
      precoRevenda: "R$ 32,00",
      imagens: [
        "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400",
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
        "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
        "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400",
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400"
      ],
      imagemAtual: 0,
      classificacao: 5,
      descricao: "Tartalete clássica e versátil! Formato elegante para apresentações sofisticadas!",
      sugestoes: ["Brigadeiro", "Mousse de maracujá", "Mousse de limão", "Ganache", "Frutas vermelhas", "Doce de leite"],
      diferenciais: ["Formato Elegante", "Receita Artesanal", "Ingredientes Premium"]
    },
    {
      id: 8,
      nome: "Tartalete Chocolate",
      sabor: "Chocolate",
      tipo: "Tartalete",
      peso: "200g",
      unidades: "45 unidades",
      preco: "R$ 42,00",
      precoRevenda: "R$ 34,00",
      imagens: [
        "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400",
        "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400",
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
        "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
        "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400"
      ],
      imagemAtual: 0,
      classificacao: 5,
      descricao: "Massa com delicioso sabor de chocolate! Perfeita para sobremesas irresistíveis!",
      sugestoes: ["Brigadeiro gourmet", "Mousse de chocolate", "Nutella", "Ganache", "Morango", "Chocolate branco"],
      diferenciais: ["Sabor Chocolate", "Receita Artesanal", "Ingredientes Premium"]
    }
  ];

  const [produtos, setProdutos] = useState(produtosBase);

  // Função para mudar imagem do produto
  const proximaImagem = (produtoId) => {
    setProdutos(produtos.map(p => {
      if (p.id === produtoId && p.imagens) {
        return {
          ...p,
          imagemAtual: (p.imagemAtual + 1) % p.imagens.length
        };
      }
      return p;
    }));
  };

  const imagemAnterior = (produtoId) => {
    setProdutos(produtos.map(p => {
      if (p.id === produtoId && p.imagens) {
        return {
          ...p,
          imagemAtual: p.imagemAtual === 0 ? p.imagens.length - 1 : p.imagemAtual - 1
        };
      }
      return p;
    }));
  };

  const selecionarImagem = (produtoId, indice) => {
    setProdutos(produtos.map(p => {
      if (p.id === produtoId) {
        return { ...p, imagemAtual: indice };
      }
      return p;
    }));
  };

  // PWA: Detectar evento de instalação
  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setMostrarInstalarPWA(true);
    };

    const handleAppInstalled = () => {
      setAppInstalado(true);
      setMostrarInstalarPWA(false);
    };

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Verificar se já está instalado
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setAppInstalado(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const instalarPWA = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setMostrarInstalarPWA(false);
    }
    
    setDeferredPrompt(null);
  };

  const formatarCNPJ = (valor) => {
    const apenasNumeros = valor.replace(/\D/g, '');
    return apenasNumeros
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2')
      .slice(0, 18);
  };

  const validarCNPJ = (cnpj) => {
    const cnpjLimpo = cnpj.replace(/\D/g, '');
    return cnpjLimpo.length === 14;
  };

  const fazerLoginRevenda = () => {
    if (!validarCNPJ(cnpjInput)) {
      alert('❌ CNPJ inválido! Digite um CNPJ com 14 dígitos.');
      return;
    }

    if (senhaInput.length < 4) {
      alert('❌ Senha deve ter pelo menos 4 caracteres.');
      return;
    }

    // Simulação de login - em produção, fazer chamada API real
    const cnpjLimpo = cnpjInput.replace(/\D/g, '');
    
    // Demo: qualquer CNPJ válido com senha "1234" funciona
    if (senhaInput === '1234') {
      setIsRevenda(true);
      setLoginRevendaAberto(false);
      alert(`✅ Bem-vindo(a) ao Portal de Revendas!\n\nCNPJ: ${cnpjInput}\n\nVocê agora tem acesso a preços especiais!`);
    } else {
      alert('❌ CNPJ ou senha incorretos.\n\nPara demo, use senha: 1234');
    }
  };

  const toggleProdutoCombo = (produto) => {
    const jaExiste = produtosCombo.find(p => p.id === produto.id);
    
    if (jaExiste) {
      setProdutosCombo(produtosCombo.filter(p => p.id !== produto.id));
    } else {
      if (produtosCombo.length >= 5) {
        alert('⚠️ Você já selecionou 5 produtos! Remova um para adicionar outro.');
        return;
      }
      setProdutosCombo([...produtosCombo, produto]);
    }
  };

  const calcularTotalCombo = () => {
    const subtotal = produtosCombo.reduce((total, produto) => {
      const preco = parseFloat(produto.preco.replace('R$ ', '').replace(',', '.'));
      return total + preco;
    }, 0);
    
    const desconto = subtotal * (descontoCombo / 100);
    const total = subtotal - desconto;
    
    return { subtotal, desconto, total };
  };

  const adicionarComboAoCarrinho = () => {
    if (produtosCombo.length !== 5) {
      alert(`⚠️ Selecione exatamente 5 produtos! Você selecionou ${produtosCombo.length}.`);
      return;
    }

    const { total } = calcularTotalCombo();
    
    const combo = {
      id: `combo-${Date.now()}`,
      nome: "Combo Personalizado (5 unidades)",
      sabor: produtosCombo.map(p => p.sabor).join(', '),
      tipo: "Combo",
      peso: "1kg (aprox.)",
      unidades: "5 caixas",
      preco: `R$ ${total.toFixed(2).replace('.', ',')}`,
      imagem: produtosCombo[0].imagem,
      classificacao: 5,
      descricao: `Combo especial com 5 produtos escolhidos por você com ${descontoCombo}% de desconto!`,
      itensCombo: produtosCombo,
      quantidade: 1
    };

    setCarrinho([...carrinho, combo]);
    setProdutosCombo([]);
    setComboAberto(false);
    
    alert(`✅ Combo adicionado ao carrinho!\n\nEconomia de ${descontoCombo}% = R$ ${calcularTotalCombo().desconto.toFixed(2)}`);
  };

  const produtosSugeridos = () => {
    // Produtos que não estão no carrinho
    const idsNoCarrinho = carrinho.map(item => item.id);
    return produtos.filter(p => !idsNoCarrinho.includes(p.id)).slice(0, 4);
  };

  const avancarCheckout = () => {
    if (etapaCheckout === 'carrinho') {
      setEtapaCheckout('sugestoes');
    } else if (etapaCheckout === 'sugestoes') {
      setEtapaCheckout('pagamento');
    }
  };

  const voltarCheckout = () => {
    if (etapaCheckout === 'sugestoes') {
      setEtapaCheckout('carrinho');
    } else if (etapaCheckout === 'pagamento') {
      setEtapaCheckout('sugestoes');
    }
  };

  const finalizarCompra = () => {
    if (!metodoPagamento) {
      alert('⚠️ Selecione uma forma de pagamento!');
      return;
    }

    // Validações básicas
    if (!dadosCliente.nome || !dadosCliente.telefone) {
      alert('⚠️ Preencha nome e telefone!');
      return;
    }

    // Se for PIX, gerar QR Code simulado
    if (metodoPagamento === 'pix') {
      gerarPIX();
      return;
    }

    // Se for cartão, abrir modal de pagamento
    if (metodoPagamento === 'credito' || metodoPagamento === 'debito') {
      setPagamentoAberto(true);
      return;
    }
  };

  const gerarPIX = () => {
    // Simulação de geração de PIX (em produção, chamar API do Mercado Pago)
    const valorTotal = calcularTotal().toFixed(2);
    
    // QR Code simulado (em produção, usar a API real)
    const qrCodeSimulado = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=00020126580014br.gov.bcb.pix0136${Date.now()}520400005303986540${valorTotal}5802BR5925Barquetes Mais Sabor6014UBERLANDIA62070503***6304`;
    
    // Código copia e cola simulado
    const codigoPixSimulado = `00020126580014br.gov.bcb.pix0136${Date.now()}520400005303986540${valorTotal}5802BR5925BarquetesMaisSabor6014UBERLANDIA62070503***6304${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    
    setPixQRCode(qrCodeSimulado);
    setPixCopiaECola(codigoPixSimulado);
    setPagamentoAberto(true);
  };

  const confirmarPagamentoCartao = () => {
    setEtapaCheckout('confirmacao');
    enviarPedidoWhatsApp();
  };

  const confirmarPagamentoPIX = () => {
    setEtapaCheckout('confirmacao');
    enviarPedidoWhatsApp();
  };

  const enviarPedidoWhatsApp = () => {

    // Criar mensagem para WhatsApp
    const itens = carrinho.map(item => 
      `• ${item.quantidade}x ${item.nome} (${item.sabor}) - ${item.preco}`
    ).join('\n');

    const subtotal = calcularSubtotal().toFixed(2);
    const desconto = calcularDesconto().toFixed(2);
    const total = calcularTotal().toFixed(2);

    let mensagem = `🛒 *NOVO PEDIDO - Barquetes Mais Sabor*\n\n`;
    mensagem += `👤 *Cliente:* ${dadosCliente.nome}\n`;
    mensagem += `📱 *Telefone:* ${dadosCliente.telefone}\n\n`;
    mensagem += `*PRODUTOS:*\n${itens}\n\n`;
    mensagem += `💰 *Subtotal:* R$ ${subtotal}\n`;
    
    if (cupomAplicado) {
      mensagem += `🎟️ *Cupom:* ${cupomAplicado.codigo} (-R$ ${desconto})\n`;
    }
    
    if (embalagemReforcada) {
      mensagem += `📦 *Embalagem Reforçada:* +R$ ${precoEmbalagemReforcada.toFixed(2)}\n`;
    }
    
    if (tipoEntrega === 'entrega') {
      mensagem += `🚚 *Frete:* +R$ ${valorFrete.toFixed(2)}\n`;
    } else {
      mensagem += `🏭 *Retirada na Fábrica* (Frete grátis)\n`;
    }
    
    mensagem += `💳 *TOTAL:* R$ ${total}\n\n`;
    mensagem += `💳 *Forma de Pagamento:* ${metodoPagamento === 'pix' ? 'PIX' : 'Cartão de Crédito'}\n\n`;
    
    if (tipoEntrega === 'retirada') {
      mensagem += `🏭 *LOCAL DE RETIRADA:*\n${enderecoFabrica}\n\n`;
      mensagem += `⏰ Horário de retirada: Segunda a Sexta, 8h às 17h\n\n`;
    } else if (dadosCliente.endereco) {
      mensagem += `📍 *Endereço de Entrega:*\n`;
      mensagem += `${dadosCliente.endereco}, ${dadosCliente.numero}\n`;
      if (dadosCliente.complemento) mensagem += `${dadosCliente.complemento}\n`;
      mensagem += `${dadosCliente.bairro} - ${dadosCliente.cidade}/${dadosCliente.estado}\n`;
      mensagem += `CEP: ${dadosCliente.cep}\n`;
    }

    if (dadosCliente.observacoes) {
      mensagem += `\n📝 *Observações do Cliente:*\n${dadosCliente.observacoes}`;
    }

    const url = `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');

    // Resetar após 3 segundos
    setTimeout(() => {
      setCarrinho([]);
      setCupomAplicado(null);
      setCupomInput('');
      setCheckoutAberto(false);
      setEtapaCheckout('carrinho');
      setMetodoPagamento(null);
      setEmbalagemReforcada(false);
      setTipoEntrega('entrega');
      setPagamentoAberto(false);
      setPixQRCode(null);
      setPixCopiaECola(null);
      setDadosCliente({
        nome: '', telefone: '', email: '', cep: '', endereco: '',
        numero: '', complemento: '', bairro: '', cidade: '', estado: '', observacoes: ''
      });
    }, 3000);
  };

  const handleImageUpload = (produtoId, e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const novosProdutos = produtos.map(p => {
          if (p.id === produtoId) {
            // Se o produto tem array de imagens, atualiza a imagem atual
            if (p.imagens && p.imagens.length > 0) {
              const novasImagens = [...p.imagens];
              novasImagens[p.imagemAtual] = reader.result;
              return {...p, imagens: novasImagens};
            }
            // Se não tem array, cria um
            return {...p, imagens: [reader.result], imagemAtual: 0};
          }
          return p;
        });
        setProdutos(novosProdutos);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setVideoUrl(reader.result);
        alert('✅ Vídeo carregado com sucesso!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoUrl(reader.result);
        alert('✅ Logo carregada com sucesso!');
      };
      reader.readAsDataURL(file);
    }
  };

  const adicionarAoCarrinho = (produto) => {
    const itemExistente = carrinho.find(item => item.id === produto.id);
    if (itemExistente) {
      setCarrinho(carrinho.map(item => 
        item.id === produto.id ? {...item, quantidade: item.quantidade + 1} : item
      ));
    } else {
      setCarrinho([...carrinho, {...produto, quantidade: 1}]);
    }
  };

  const removerDoCarrinho = (produtoId) => {
    setCarrinho(carrinho.filter(item => item.id !== produtoId));
  };

  const alterarQuantidade = (produtoId, novaQuantidade) => {
    if (novaQuantidade === 0) {
      removerDoCarrinho(produtoId);
    } else {
      setCarrinho(carrinho.map(item => 
        item.id === produtoId ? {...item, quantidade: novaQuantidade} : item
      ));
    }
  };

  const aplicarCupom = () => {
    const cupom = cuponsValidos[cupomInput.toUpperCase()];
    if (cupom) {
      setCupomAplicado({codigo: cupomInput.toUpperCase(), ...cupom});
      alert(`✅ Cupom "${cupomInput.toUpperCase()}" aplicado! ${cupom.descricao}`);
    } else {
      alert('❌ Cupom inválido!');
    }
  };

  const calcularSubtotal = () => {
    return carrinho.reduce((total, item) => {
      const preco = parseFloat(item.preco.replace('R$ ', '').replace(',', '.'));
      return total + (preco * item.quantidade);
    }, 0);
  };

  const calcularDesconto = () => {
    if (!cupomAplicado) return 0;
    const subtotal = calcularSubtotal();
    if (cupomAplicado.tipo === 'porcentagem') {
      return subtotal * (cupomAplicado.desconto / 100);
    } else {
      return cupomAplicado.desconto;
    }
  };

  const calcularTotal = () => {
    const subtotalComDesconto = calcularSubtotal() - calcularDesconto();
    const valorEmbalagem = embalagemReforcada ? precoEmbalagemReforcada : 0;
    const valorEntrega = tipoEntrega === 'entrega' ? valorFrete : 0;
    return subtotalComDesconto + valorEmbalagem + valorEntrega;
  };

  const finalizarPedido = () => {
    const numeroPedido = `BMS${Date.now().toString().slice(-6)}`;
    const novoPedido = {
      id: numeroPedido,
      data: new Date().toLocaleString('pt-BR'),
      itens: [...carrinho],
      subtotal: calcularSubtotal(),
      desconto: calcularDesconto(),
      total: calcularTotal(),
      cupom: cupomAplicado?.codigo || null,
      status: 'aguardando_pagamento',
      rastreio: null
    };
    
    setPedidoAtual(novoPedido);
    setPedidos([...pedidos, novoPedido]);
    setMostrarPagamento(true);
  };

  const confirmarPagamento = (metodoPagamento) => {
    const pedido = {...pedidoAtual};
    pedido.status = 'pedido_confirmado';
    pedido.metodoPagamento = metodoPagamento;
    
    setPedidos(pedidos.map(p => p.id === pedido.id ? pedido : p));
    
    enviarNotificacaoWhatsApp(pedido, 'confirmado');
    
    setCarrinho([]);
    setCupomAplicado(null);
    setCupomInput('');
    setMostrarPagamento(false);
    setCheckoutAberto(false);
    
    alert(`✅ Pedido #${pedido.id} confirmado!\n\nVocê receberá atualizações por WhatsApp.`);
  };

  const enviarNotificacaoWhatsApp = (pedido, tipoNotificacao) => {
    let mensagem = '';
    
    switch(tipoNotificacao) {
      case 'confirmado':
        mensagem = `🎉 *PEDIDO CONFIRMADO!*\n\n📦 Pedido: #${pedido.id}\n💰 Total: R$ ${pedido.total.toFixed(2)}\n\n✅ Pagamento aprovado!\n⏱️ Status: Pedido Confirmado\n\nEm breve você receberá atualização quando o pedido entrar em produção.`;
        break;
      case 'producao':
        mensagem = `🔥 *PEDIDO EM PRODUÇÃO*\n\n📦 Pedido: #${pedido.id}\n\n👨‍🍳 Suas barquetes estão sendo preparadas com todo carinho!\n\n⏱️ Previsão: 24-48h`;
        break;
      case 'enviado':
        mensagem = `🚚 *PEDIDO ENVIADO!*\n\n📦 Pedido: #${pedido.id}\n📮 Código Rastreio: ${pedido.rastreio || 'BR123456789XX'}\n\nAcompanhe em: https://rastreamento.correios.com.br\n\n✅ Seu pedido está a caminho!`;
        break;
      case 'entregue':
        mensagem = `🎊 *PEDIDO ENTREGUE!*\n\n📦 Pedido: #${pedido.id}\n\n✅ Pedido entregue com sucesso!\n\nEsperamos que você aproveite suas Barquetes Mais Sabor! 🥐\n\n⭐ Avalie sua experiência!`;
        break;
      default:
        mensagem = `Atualização do pedido #${pedido.id}`;
    }
    
    const url = `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
  };

  const atualizarStatusPedido = (pedidoId, novoStatus, codigoRastreio = null) => {
    const pedidoIndex = pedidos.findIndex(p => p.id === pedidoId);
    if (pedidoIndex !== -1) {
      const novosPedidos = [...pedidos];
      novosPedidos[pedidoIndex].status = novoStatus;
      if (codigoRastreio) {
        novosPedidos[pedidoIndex].rastreio = codigoRastreio;
      }
      setPedidos(novosPedidos);
      enviarNotificacaoWhatsApp(novosPedidos[pedidoIndex], novoStatus.replace('_', ''));
    }
  };

  const enviarWhatsApp = (produto) => {
    const mensagem = produto 
      ? `Olá! Tenho interesse na *${produto.nome}* - Sabor: ${produto.sabor}\n💰 ${produto.preco} (${produto.unidades})\n\nGostaria de mais informações!`
      : `Olá! Gostaria de conhecer mais sobre as *Barquetes Mais Sabor*! 🥐`;
    const url = `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-red-50 pb-24">
      {/* Banner de Status Online/Offline */}
      {!isOnline && (
        <div className="bg-red-500 text-white py-2 px-4 text-center text-sm font-semibold flex items-center justify-center gap-2">
          <WifiOff size={16} />
          Você está offline. Algumas funcionalidades podem estar limitadas.
        </div>
      )}

      {/* Banner PWA - Instalar App */}
      {mostrarInstalarPWA && !appInstalado && (
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 shadow-lg">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Download size={24} className="flex-shrink-0" />
              <div>
                <p className="font-bold">Instale nosso App!</p>
                <p className="text-sm text-blue-100">Acesso rápido, funciona offline e notificações</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={instalarPWA}
                className="bg-white text-blue-600 hover:bg-blue-50 font-bold py-2 px-4 rounded-lg transition-colors whitespace-nowrap"
              >
                Instalar
              </button>
              <button
                onClick={() => setMostrarInstalarPWA(false)}
                className="bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Pagamento PIX/Cartão */}
      {pagamentoAberto && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            {/* PIX */}
            {metodoPagamento === 'pix' && (
              <>
                <div className="bg-gradient-to-r from-teal-500 to-teal-600 text-white p-6 rounded-t-2xl">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold">💚 Pagamento PIX</h2>
                    <button 
                      onClick={() => setPagamentoAberto(false)} 
                      className="bg-white/20 hover:bg-white/30 rounded-full p-2"
                    >
                      <X size={20} />
                    </button>
                  </div>
                  <p className="text-teal-100 text-sm mt-2">Escaneie o QR Code ou copie o código</p>
                </div>

                <div className="p-6">
                  {/* QR Code */}
                  <div className="bg-white border-4 border-teal-500 rounded-2xl p-4 mb-6 flex flex-col items-center">
                    <img 
                      src={pixQRCode} 
                      alt="QR Code PIX" 
                      className="w-64 h-64 mb-4"
                    />
                    <div className="w-full bg-gradient-to-br from-teal-50 to-green-50 rounded-lg p-4 border-2 border-teal-200">
                      <p className="text-center font-bold text-2xl text-teal-700 mb-2">
                        R$ {calcularTotal().toFixed(2)}
                      </p>
                      <p className="text-center text-sm text-teal-600">
                        Barquetes Mais Sabor
                      </p>
                    </div>
                  </div>

                  {/* Copia e Cola */}
                  <div className="mb-6">
                    <p className="font-semibold text-gray-800 mb-2">📋 Código Copia e Cola:</p>
                    <div className="bg-gray-100 rounded-lg p-3 mb-3">
                      <p className="text-xs text-gray-600 break-all font-mono">
                        {pixCopiaECola}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(pixCopiaECola);
                        alert('✅ Código PIX copiado!');
                      }}
                      className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 rounded-lg transition-colors"
                    >
                      📋 Copiar Código PIX
                    </button>
                  </div>

                  {/* Instruções */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <p className="font-semibold text-blue-800 mb-2">📱 Como pagar:</p>
                    <ol className="text-sm text-blue-700 space-y-1">
                      <li>1. Abra o app do seu banco</li>
                      <li>2. Escolha pagar com PIX</li>
                      <li>3. Escaneie o QR Code ou cole o código</li>
                      <li>4. Confirme o pagamento</li>
                    </ol>
                  </div>

                  {/* Bandeiras aceitas */}
                  <div className="text-center mb-6">
                    <p className="text-xs text-gray-500 mb-2">Aceito em todos os bancos:</p>
                    <div className="flex justify-center gap-2 flex-wrap">
                      <span className="bg-gray-100 px-3 py-1 rounded text-xs font-semibold text-gray-600">Nubank</span>
                      <span className="bg-gray-100 px-3 py-1 rounded text-xs font-semibold text-gray-600">Inter</span>
                      <span className="bg-gray-100 px-3 py-1 rounded text-xs font-semibold text-gray-600">Itaú</span>
                      <span className="bg-gray-100 px-3 py-1 rounded text-xs font-semibold text-gray-600">Bradesco</span>
                      <span className="bg-gray-100 px-3 py-1 rounded text-xs font-semibold text-gray-600">Caixa</span>
                    </div>
                  </div>

                  <button
                    onClick={confirmarPagamentoPIX}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 rounded-lg transition-all shadow-lg"
                  >
                    ✅ Já Paguei - Confirmar Pedido
                  </button>
                </div>
              </>
            )}

            {/* Cartão de Crédito/Débito */}
            {(metodoPagamento === 'credito' || metodoPagamento === 'debito') && (
              <>
                <div className={`bg-gradient-to-r ${
                  metodoPagamento === 'credito' 
                    ? 'from-purple-500 to-purple-600' 
                    : 'from-blue-500 to-blue-600'
                } text-white p-6 rounded-t-2xl`}>
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold">
                      {metodoPagamento === 'credito' ? '💳 Cartão de Crédito' : '💵 Cartão de Débito'}
                    </h2>
                    <button 
                      onClick={() => setPagamentoAberto(false)} 
                      className="bg-white/20 hover:bg-white/30 rounded-full p-2"
                    >
                      <X size={20} />
                    </button>
                  </div>
                  <p className={`${
                    metodoPagamento === 'credito' ? 'text-purple-100' : 'text-blue-100'
                  } text-sm mt-2`}>
                    Pagamento seguro via Mercado Pago
                  </p>
                </div>

                <div className="p-6">
                  {/* Valor Total */}
                  <div className="bg-gradient-to-br from-gray-50 to-orange-50 rounded-xl p-6 mb-6 border-2 border-orange-200 text-center">
                    <p className="text-gray-600 mb-2">Total a Pagar:</p>
                    <p className="text-4xl font-bold text-orange-600 mb-2">
                      R$ {calcularTotal().toFixed(2)}
                    </p>
                    {metodoPagamento === 'credito' && (
                      <p className="text-sm text-gray-600">
                        ou 3x de R$ {(calcularTotal() / 3).toFixed(2)} sem juros
                      </p>
                    )}
                  </div>

                  {/* Formulário de Cartão */}
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Número do Cartão
                      </label>
                      <input
                        type="text"
                        placeholder="0000 0000 0000 0000"
                        maxLength="19"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Validade
                        </label>
                        <input
                          type="text"
                          placeholder="MM/AA"
                          maxLength="5"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          CVV
                        </label>
                        <input
                          type="text"
                          placeholder="123"
                          maxLength="4"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Nome no Cartão
                      </label>
                      <input
                        type="text"
                        placeholder="Como está escrito no cartão"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        CPF do Titular
                      </label>
                      <input
                        type="text"
                        placeholder="000.000.000-00"
                        maxLength="14"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                      />
                    </div>

                    {metodoPagamento === 'credito' && (
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Parcelas
                        </label>
                        <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none">
                          <option>1x de R$ {calcularTotal().toFixed(2)} sem juros</option>
                          <option>2x de R$ {(calcularTotal() / 2).toFixed(2)} sem juros</option>
                          <option>3x de R$ {(calcularTotal() / 3).toFixed(2)} sem juros</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Bandeiras */}
                  <div className="text-center mb-6">
                    <p className="text-xs text-gray-500 mb-2">Bandeiras aceitas:</p>
                    <div className="flex justify-center gap-2 flex-wrap">
                      <span className="bg-gray-100 px-3 py-1 rounded text-xs font-semibold text-gray-600">Visa</span>
                      <span className="bg-gray-100 px-3 py-1 rounded text-xs font-semibold text-gray-600">Mastercard</span>
                      <span className="bg-gray-100 px-3 py-1 rounded text-xs font-semibold text-gray-600">Elo</span>
                      <span className="bg-gray-100 px-3 py-1 rounded text-xs font-semibold text-gray-600">Amex</span>
                      <span className="bg-gray-100 px-3 py-1 rounded text-xs font-semibold text-gray-600">Hipercard</span>
                    </div>
                  </div>

                  {/* Segurança */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <p className="text-sm text-blue-700 flex items-center gap-2">
                      <span>🔒</span>
                      <strong>Pagamento 100% seguro via Mercado Pago</strong>
                    </p>
                  </div>

                  <button
                    onClick={confirmarPagamentoCartao}
                    className={`w-full bg-gradient-to-r ${
                      metodoPagamento === 'credito'
                        ? 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700'
                        : 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700'
                    } text-white font-bold py-4 rounded-lg transition-all shadow-lg`}
                  >
                    ✅ Confirmar Pagamento
                  </button>

                  <p className="text-center text-xs text-gray-500 mt-4">
                    Ao confirmar, você concorda com os termos de uso do Mercado Pago
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Modal Monte seu Combo */}
      {comboAberto && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl w-full my-8">
            <div className="sticky top-0 bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-t-2xl z-10">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">🎁 Monte seu Combo Personalizado</h2>
                  <p className="text-green-100 text-sm mt-1">
                    Escolha 5 produtos e ganhe {descontoCombo}% de desconto!
                  </p>
                </div>
                <button 
                  onClick={() => setComboAberto(false)} 
                  className="bg-white/20 hover:bg-white/30 rounded-full p-2"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Contador de Produtos Selecionados */}
              <div className="mt-4 bg-white/20 backdrop-blur rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Produtos Selecionados:</span>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <div
                        key={num}
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          produtosCombo.length >= num
                            ? 'bg-white text-green-600'
                            : 'bg-white/30 text-white/50'
                        }`}
                      >
                        {num}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6">
              {/* Lista de Produtos para Selecionar */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {produtos.map((produto) => {
                  const selecionado = produtosCombo.find(p => p.id === produto.id);
                  
                  return (
                    <div
                      key={produto.id}
                      onClick={() => toggleProdutoCombo(produto)}
                      className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                        selecionado
                          ? 'border-green-500 bg-green-50 shadow-lg'
                          : 'border-gray-200 hover:border-green-300 hover:shadow-md'
                      }`}
                    >
                      <div className="flex gap-4">
                        <img
                          src={produto.imagem}
                          alt={produto.nome}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-bold text-gray-800">{produto.nome}</h3>
                              <p className="text-sm text-gray-600">{produto.sabor}</p>
                              <p className="text-sm text-orange-600 font-semibold mt-1">
                                {produto.preco}
                              </p>
                            </div>
                            {selecionado && (
                              <div className="bg-green-500 text-white rounded-full p-1">
                                <CheckCircle size={20} />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Resumo do Combo */}
              {produtosCombo.length > 0 && (
                <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6 mb-6 border-2 border-green-200">
                  <h3 className="font-bold text-lg text-gray-800 mb-4">📋 Resumo do Combo</h3>
                  
                  <div className="space-y-2 mb-4">
                    {produtosCombo.map((produto, index) => (
                      <div key={produto.id} className="flex justify-between items-center text-sm">
                        <span className="text-gray-700">
                          {index + 1}. {produto.nome} ({produto.sabor})
                        </span>
                        <span className="font-semibold text-gray-800">{produto.preco}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t-2 border-green-300 pt-4 space-y-2">
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal ({produtosCombo.length} produtos):</span>
                      <span className="font-semibold">
                        R$ {calcularTotalCombo().subtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span className="font-semibold">Desconto ({descontoCombo}%):</span>
                      <span className="font-bold">
                        - R$ {calcularTotalCombo().desconto.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-xl font-bold text-gray-800 pt-2 border-t-2 border-green-300">
                      <span>Total do Combo:</span>
                      <span className="text-green-600">
                        R$ {calcularTotalCombo().total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Informações e Botões */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-700">
                  <strong>ℹ️ Como funciona:</strong><br/>
                  1. Selecione exatamente 5 produtos da lista acima<br/>
                  2. Ganhe automaticamente {descontoCombo}% de desconto<br/>
                  3. Adicione ao carrinho e finalize seu pedido
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setProdutosCombo([]);
                  }}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-lg transition-colors"
                  disabled={produtosCombo.length === 0}
                >
                  Limpar Seleção
                </button>
                <button
                  onClick={adicionarComboAoCarrinho}
                  disabled={produtosCombo.length !== 5}
                  className={`flex-1 font-bold py-3 rounded-lg transition-all shadow-lg ${
                    produtosCombo.length === 5
                      ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white cursor-pointer'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {produtosCombo.length === 5
                    ? `🎁 Adicionar Combo ao Carrinho`
                    : `Selecione ${5 - produtosCombo.length} produto(s)`}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Login Revenda */}
      {loginRevendaAberto && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full">
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">🏪 Portal de Revendas</h2>
                <button 
                  onClick={() => setLoginRevendaAberto(false)} 
                  className="bg-white/20 hover:bg-white/30 rounded-full p-2"
                >
                  <X size={20} />
                </button>
              </div>
              <p className="text-purple-100 text-sm mt-2">Faça login com seu CNPJ</p>
            </div>

            <div className="p-6">
              {!isRevenda ? (
                <>
                  <div className="mb-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      CNPJ da Empresa
                    </label>
                    <input
                      type="text"
                      placeholder="00.000.000/0000-00"
                      value={cnpjInput}
                      onChange={(e) => setCnpjInput(formatarCNPJ(e.target.value))}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none text-lg"
                      maxLength="18"
                    />
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Senha
                    </label>
                    <input
                      type="password"
                      placeholder="••••••"
                      value={senhaInput}
                      onChange={(e) => setSenhaInput(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none text-lg"
                    />
                  </div>

                  <button
                    onClick={fazerLoginRevenda}
                    className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-bold py-3 rounded-lg transition-all shadow-lg hover:shadow-xl mb-4"
                  >
                    Entrar
                  </button>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <p className="text-xs text-blue-700 mb-2">
                      <strong>💼 Benefícios para Revendedores:</strong>
                    </p>
                    <ul className="text-xs text-blue-600 space-y-1">
                      <li>• Descontos de até 20% nos preços</li>
                      <li>• Condições especiais de pagamento</li>
                      <li>• Pedidos mínimos reduzidos</li>
                      <li>• Suporte exclusivo</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <p className="text-xs text-gray-600 mb-2">
                      <strong>🔐 Demo - Credenciais de teste:</strong>
                    </p>
                    <p className="text-xs text-gray-500">
                      CNPJ: Qualquer CNPJ válido (14 dígitos)<br/>
                      Senha: <code className="bg-gray-200 px-2 py-1 rounded">1234</code>
                    </p>
                  </div>

                  <div className="text-center mt-4">
                    <button
                      onClick={() => {
                        const mensagem = "Olá! Gostaria de me tornar revendedor das Barquetes Mais Sabor. Como faço para me cadastrar?";
                        window.open(`https://wa.me/${whatsappNumero}?text=${encodeURIComponent(mensagem)}`, '_blank');
                      }}
                      className="text-purple-600 hover:text-purple-700 text-sm font-semibold"
                    >
                      Não tem cadastro? Fale conosco →
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={32} className="text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Bem-vindo(a)!</h3>
                    <p className="text-gray-600">CNPJ: {cnpjInput}</p>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 mb-4">
                    <h4 className="font-bold text-purple-900 mb-3">💰 Seus Descontos Ativos:</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700">Barquetes (R$ 35,00):</span>
                        <span className="font-bold text-green-600">R$ 28,00 (-20%)</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700">Barquetes Sabor (R$ 38,00):</span>
                        <span className="font-bold text-green-600">R$ 30,00 (-21%)</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700">Tartaletes (R$ 40-42,00):</span>
                        <span className="font-bold text-green-600">R$ 32-34,00 (-20%)</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <p className="text-sm text-blue-700">
                      <strong>ℹ️ Informação:</strong> Os preços especiais já estão sendo exibidos no catálogo!
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setLoginRevendaAberto(false)}
                      className="flex-1 bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 rounded-lg transition-colors"
                    >
                      Ver Catálogo
                    </button>
                    <button
                      onClick={() => {
                        setIsRevenda(false);
                        setCnpjInput('');
                        setSenhaInput('');
                      }}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors"
                    >
                      Sair
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
      
      <header className="bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 text-white p-6 sticky top-0 z-40 shadow-xl">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              {logoUrl ? (
                <div className="relative">
                  <img 
                    src={logoUrl}
                    alt="Logo" 
                    className="w-20 h-20 object-contain bg-white rounded-lg p-1"
                  />
                  {modoEdicao && (
                    <label className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center cursor-pointer hover:bg-opacity-60 transition-opacity rounded-lg">
                      <span className="text-white text-xs font-bold">📷</span>
                      <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                    </label>
                  )}
                </div>
              ) : modoEdicao ? (
                <label className="w-20 h-20 bg-white/20 border-2 border-dashed border-white rounded-lg flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors">
                  <span className="text-white text-xs font-bold text-center">+ Logo</span>
                  <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                </label>
              ) : null}
              <div>
                <h1 className="text-3xl font-bold mb-1">Barquetes</h1>
                <h2 className="text-4xl font-black mb-2">MAIS <span className="text-yellow-300">+</span> Sabor</h2>
                <p className="text-orange-100 text-sm flex items-center gap-1">
                  <MapPin size={14} />
                  {cidade}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setModoEdicao(!modoEdicao)}
                className="bg-white/20 hover:bg-white/30 backdrop-blur px-4 py-2 rounded-lg text-sm font-semibold"
              >
                {modoEdicao ? '✓ Pronto' : '📝 Editar'}
              </button>
              {pedidos.length > 0 && (
                <button
                  onClick={() => setAcompanhamentoAberto(true)}
                  className="bg-white/20 hover:bg-white/30 backdrop-blur px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2"
                >
                  <Package size={16} />
                  {pedidos.length}
                </button>
              )}
              {!appInstalado && !mostrarInstalarPWA && deferredPrompt && (
                <button
                  onClick={instalarPWA}
                  className="bg-white/20 hover:bg-white/30 backdrop-blur px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2"
                  title="Instalar App"
                >
                  <Download size={16} />
                </button>
              )}
              {carrinho.length > 0 && (
                <button
                  onClick={() => setCheckoutAberto(true)}
                  className="bg-white text-orange-600 hover:bg-orange-50 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 relative"
                >
                  <ShoppingCart size={18} />
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {carrinho.reduce((total, item) => total + item.quantidade, 0)}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="bg-white shadow-lg m-4 rounded-2xl overflow-hidden border-2 border-orange-200">
        <div className="bg-gradient-to-r from-orange-400 to-red-500 p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">🥐 Barquetes Artesanais Premium</h2>
          <p className="text-orange-50 mb-3">Saborizadas, crocantes e irresistíveis!</p>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full text-sm">✓ Receita Artesanal</span>
            <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full text-sm">✓ Ingredientes Premium</span>
            <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full text-sm">✓ Crocância Garantida</span>
            {isRevenda && (
              <span className="bg-green-400 text-green-900 px-3 py-1 rounded-full text-sm font-bold">
                ⭐ Revenda Ativa - Preços Especiais
              </span>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setVideoAberto(true)}
              className="bg-white text-orange-600 hover:bg-orange-50 font-semibold py-2 px-4 rounded-lg flex items-center gap-2"
            >
              <Play size={18} />
              Receitas
            </button>
            <button
              onClick={() => setComboAberto(true)}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2"
            >
              🎁 Monte seu Combo
            </button>
            <button
              onClick={() => setLoginRevendaAberto(true)}
              className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2"
            >
              {isRevenda ? '✓ Revenda' : '🏪 Revenda'}
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4 max-w-4xl mx-auto">
        <h3 className="text-xl font-bold text-gray-800 mb-2">🥐 Barquetes Saborizadas</h3>
        
        {produtos.filter(p => p.tipo === "Barquete").map((produto) => (
          <div key={produto.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all border-2 border-gray-100 hover:border-orange-200">
            <div className="flex">
              <div className="relative w-32 h-32 flex-shrink-0">
                <img src={produto.imagem} alt={produto.nome} className="w-full h-full object-cover" />
                {modoEdicao && (
                  <label className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center cursor-pointer hover:bg-opacity-60 transition-opacity">
                    <span className="text-white text-xs font-bold">📷 Trocar</span>
                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(produto.id, e)} className="hidden" />
                  </label>
                )}
                <div className="absolute bottom-2 left-2 bg-gradient-to-r from-orange-500 to-red-600 text-white text-xs px-2 py-1 rounded-full font-bold">
                  {produto.sabor}
                </div>
              </div>
              
              <div className="flex-1 p-4">
                <h3 className="font-bold text-lg text-gray-800 mb-1">{produto.nome}</h3>
                
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(produto.classificacao)].map((_, i) => (
                    <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>

                <p className="text-sm text-gray-600 mb-1">📦 {produto.peso} • {produto.unidades}</p>
                <p className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  {isRevenda ? produto.precoRevenda : produto.preco}
                  {isRevenda && (
                    <span className="block text-xs text-gray-500 line-through">
                      Normal: {produto.preco}
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex border-t-2 border-gray-100">
              <button
                onClick={() => setProdutoSelecionado(produto)}
                className="flex-1 py-3 flex items-center justify-center gap-2 text-gray-700 hover:bg-orange-50 transition-colors border-r-2 border-gray-100 font-medium"
              >
                <Info size={18} />
                Detalhes
              </button>
              <button
                onClick={() => adicionarAoCarrinho(produto)}
                className="flex-1 py-3 flex items-center justify-center gap-2 text-orange-600 hover:bg-orange-50 transition-colors font-bold border-r-2 border-gray-100"
              >
                <ShoppingCart size={18} />
                Adicionar
              </button>
              <button
                onClick={() => enviarWhatsApp(produto)}
                className="flex-1 py-3 flex items-center justify-center gap-2 text-green-600 hover:bg-green-50 transition-colors font-bold"
              >
                <MessageCircle size={18} />
                WhatsApp
              </button>
            </div>
          </div>
        ))}

        <h3 className="text-xl font-bold text-gray-800 mb-2 mt-8">🧁 Tartaletes Premium</h3>
        
        {produtos.filter(p => p.tipo === "Tartalete").map((produto) => (
          <div key={produto.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all border-2 border-gray-100 hover:border-orange-200">
            <div className="flex">
              <div className="relative w-32 h-32 flex-shrink-0">
                <img src={produto.imagem} alt={produto.nome} className="w-full h-full object-cover" />
                {modoEdicao && (
                  <label className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center cursor-pointer hover:bg-opacity-60 transition-opacity">
                    <span className="text-white text-xs font-bold">📷 Trocar</span>
                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(produto.id, e)} className="hidden" />
                  </label>
                )}
                <div className="absolute bottom-2 left-2 bg-gradient-to-r from-orange-500 to-red-600 text-white text-xs px-2 py-1 rounded-full font-bold">
                  {produto.sabor}
                </div>
              </div>
              
              <div className="flex-1 p-4">
                <h3 className="font-bold text-lg text-gray-800 mb-1">{produto.nome}</h3>
                
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(produto.classificacao)].map((_, i) => (
                    <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>

                <p className="text-sm text-gray-600 mb-1">📦 {produto.peso} • {produto.unidades}</p>
                <p className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  {produto.preco}
                </p>
              </div>
            </div>

            <div className="flex border-t-2 border-gray-100">
              <button
                onClick={() => setProdutoSelecionado(produto)}
                className="flex-1 py-3 flex items-center justify-center gap-2 text-gray-700 hover:bg-orange-50 transition-colors border-r-2 border-gray-100 font-medium"
              >
                <Info size={18} />
                Detalhes
              </button>
              <button
                onClick={() => adicionarAoCarrinho(produto)}
                className="flex-1 py-3 flex items-center justify-center gap-2 text-orange-600 hover:bg-orange-50 transition-colors font-bold border-r-2 border-gray-100"
              >
                <ShoppingCart size={18} />
                Adicionar
              </button>
              <button
                onClick={() => enviarWhatsApp(produto)}
                className="flex-1 py-3 flex items-center justify-center gap-2 text-green-600 hover:bg-green-50 transition-colors font-bold"
              >
                <MessageCircle size={18} />
                WhatsApp
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="m-4 p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border-2 border-orange-200 max-w-4xl mx-auto">
        <h3 className="font-bold text-xl mb-3 text-gray-800">✨ Por que escolher Barquetes Mais Sabor?</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-orange-500 font-bold">✓</span>
            <span><strong>8 Sabores Exclusivos:</strong> Tradicional, Queijo, Ervas Finas, Pizza, Bacon, Pimenta + Tartaletes</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-500 font-bold">✓</span>
            <span><strong>Ingredientes Premium:</strong> Selecionados para qualidade superior</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-500 font-bold">✓</span>
            <span><strong>Receita Artesanal:</strong> Feitas com cuidado e dedicação</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-500 font-bold">✓</span>
            <span><strong>Crocância Garantida:</strong> Textura perfeita em cada mordida</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-500 font-bold">✓</span>
            <span><strong>Versáteis:</strong> Perfeitas para festas, eventos ou dia a dia</span>
          </li>
        </ul>
      </div>

      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-orange-200 shadow-2xl p-4 z-30">
        <div className="max-w-4xl mx-auto">
          {carrinho.length > 0 ? (
            <div className="flex gap-2">
              <button
                onClick={() => setCheckoutAberto(true)}
                className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2"
              >
                <ShoppingCart size={20} />
                Ver Carrinho ({carrinho.reduce((total, item) => total + item.quantidade, 0)})
              </button>
              <button
                onClick={() => enviarWhatsApp(null)}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => enviarWhatsApp(null)}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2"
            >
              <MessageCircle size={22} />
              Fale Conosco pelo WhatsApp
            </button>
          )}
          <p className="text-center text-xs text-gray-600 mt-2">
            📍 {cidade} • 📱 WhatsApp: (34) 99258-1415
          </p>
        </div>
      </footer>

      {/* Modal Checkout Personalizado */}
      {checkoutAberto && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header com Progresso */}
            <div className="sticky top-0 bg-gradient-to-r from-orange-500 to-red-600 text-white p-6 rounded-t-2xl z-10">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">
                  {etapaCheckout === 'carrinho' && '🛒 Seu Carrinho'}
                  {etapaCheckout === 'sugestoes' && '✨ Aproveite também'}
                  {etapaCheckout === 'pagamento' && '💳 Pagamento'}
                  {etapaCheckout === 'confirmacao' && '✅ Pedido Confirmado'}
                </h2>
                <button onClick={() => setCheckoutAberto(false)} className="bg-white/20 hover:bg-white/30 rounded-full p-2">
                  <X size={20} />
                </button>
              </div>

              {/* Barra de Progresso */}
              <div className="flex items-center gap-2">
                <div className={`flex-1 h-2 rounded-full ${etapaCheckout === 'carrinho' ? 'bg-white' : 'bg-white/50'}`} />
                <div className={`flex-1 h-2 rounded-full ${etapaCheckout === 'sugestoes' ? 'bg-white' : 'bg-white/50'}`} />
                <div className={`flex-1 h-2 rounded-full ${etapaCheckout === 'pagamento' ? 'bg-white' : 'bg-white/50'}`} />
                <div className={`flex-1 h-2 rounded-full ${etapaCheckout === 'confirmacao' ? 'bg-white' : 'bg-white/50'}`} />
              </div>
            </div>

            <div className="p-6">
              {/* ETAPA 1: CARRINHO */}
              {etapaCheckout === 'carrinho' && (
                <>
                  {carrinho.length === 0 ? (
                    <div className="text-center py-8">
                      <ShoppingCart size={48} className="mx-auto mb-4 text-gray-300" />
                      <p className="text-gray-500">Seu carrinho está vazio</p>
                    </div>
                  ) : (
                    <>
                      {/* Itens do Carrinho */}
                      <div className="space-y-4 mb-6">
                        {carrinho.map((item) => (
                          <div key={item.id} className="flex gap-4 bg-gray-50 rounded-lg p-4">
                            <img src={item.imagem} alt={item.nome} className="w-20 h-20 object-cover rounded-lg" />
                            <div className="flex-1">
                              <h3 className="font-bold text-gray-800">{item.nome}</h3>
                              <p className="text-sm text-gray-600">{item.sabor}</p>
                              {item.itensCombo && (
                                <p className="text-xs text-green-600 mt-1">🎁 Combo com {descontoCombo}% OFF</p>
                              )}
                              <p className="text-orange-600 font-bold">{item.preco}</p>
                              
                              <div className="flex items-center gap-2 mt-2">
                                <button
                                  onClick={() => alterarQuantidade(item.id, item.quantidade - 1)}
                                  className="bg-gray-200 hover:bg-gray-300 w-8 h-8 rounded-full flex items-center justify-center font-bold"
                                >
                                  -
                                </button>
                                <span className="font-bold w-8 text-center">{item.quantidade}</span>
                                <button
                                  onClick={() => alterarQuantidade(item.id, item.quantidade + 1)}
                                  className="bg-orange-500 hover:bg-orange-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold"
                                >
                                  +
                                </button>
                                <button
                                  onClick={() => removerDoCarrinho(item.id)}
                                  className="ml-auto text-red-500 hover:text-red-700 text-sm font-semibold"
                                >
                                  Remover
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Cupom */}
                      <div className="border-t pt-4 mb-4">
                        <h3 className="font-bold text-gray-800 mb-3">🎟️ Cupom de Desconto</h3>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Digite o cupom"
                            value={cupomInput}
                            onChange={(e) => setCupomInput(e.target.value.toUpperCase())}
                            className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none uppercase"
                          />
                          <button
                            onClick={aplicarCupom}
                            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold"
                          >
                            Aplicar
                          </button>
                        </div>
                        {cupomAplicado && (
                          <div className="mt-2 bg-green-50 border border-green-200 rounded-lg p-3 flex items-center justify-between">
                            <span className="text-green-700 text-sm font-semibold">
                              ✓ {cupomAplicado.codigo} - {cupomAplicado.descricao}
                            </span>
                            <button
                              onClick={() => {setCupomAplicado(null); setCupomInput('');}}
                              className="text-red-500 hover:text-red-700 text-sm"
                            >
                              Remover
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Resumo */}
                      <div className="border-t pt-4 space-y-2 mb-6">
                        <div className="flex justify-between text-gray-700">
                          <span>Subtotal:</span>
                          <span className="font-semibold">R$ {calcularSubtotal().toFixed(2)}</span>
                        </div>
                        {cupomAplicado && (
                          <div className="flex justify-between text-green-600">
                            <span>Desconto ({cupomAplicado.codigo}):</span>
                            <span className="font-semibold">- R$ {calcularDesconto().toFixed(2)}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-xl font-bold text-gray-800 pt-2 border-t">
                          <span>Total:</span>
                          <span className="text-orange-600">R$ {calcularTotal().toFixed(2)}</span>
                        </div>
                      </div>

                      <button
                        onClick={avancarCheckout}
                        className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 rounded-lg"
                      >
                        Continuar →
                      </button>
                    </>
                  )}
                </>
              )}

              {/* ETAPA 2: SUGESTÕES */}
              {etapaCheckout === 'sugestoes' && (
                <>
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      ✨ Que tal adicionar mais sabor ao seu pedido?
                    </h3>
                    <p className="text-gray-600 mb-4">Clientes que compraram estes produtos também gostaram de:</p>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {produtosSugeridos().map((produto) => {
                        const jaNoCarrinho = carrinho.find(item => item.id === produto.id);
                        
                        return (
                          <div key={produto.id} className="border-2 border-gray-200 rounded-xl p-4 hover:border-orange-300 hover:shadow-lg transition-all relative">
                            <img src={produto.imagem} alt={produto.nome} className="w-full h-32 object-cover rounded-lg mb-3" />
                            <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                              OFERTA
                            </div>
                            <h4 className="font-bold text-sm text-gray-800 mb-1">{produto.nome}</h4>
                            <p className="text-xs text-gray-600 mb-2">{produto.sabor}</p>
                            <div className="flex items-center gap-1 mb-2">
                              {[...Array(produto.classificacao)].map((_, i) => (
                                <Star key={i} size={12} fill="#f59e0b" color="#f59e0b" />
                              ))}
                            </div>
                            <p className="text-orange-600 font-bold text-lg mb-3">{produto.preco}</p>
                            
                            {jaNoCarrinho ? (
                              <div className="bg-green-50 border border-green-200 rounded-lg p-2 text-center">
                                <p className="text-green-600 text-xs font-semibold">✓ Já no carrinho</p>
                              </div>
                            ) : (
                              <button
                                onClick={() => {
                                  adicionarAoCarrinho(produto);
                                  // Efeito visual de feedback
                                  const btn = event.target;
                                  btn.textContent = '✓ Adicionado!';
                                  btn.classList.add('bg-green-500', 'hover:bg-green-600');
                                  btn.classList.remove('bg-orange-500', 'hover:bg-orange-600');
                                  setTimeout(() => {
                                    btn.textContent = '+ Adicionar';
                                    btn.classList.remove('bg-green-500', 'hover:bg-green-600');
                                    btn.classList.add('bg-orange-500', 'hover:bg-orange-600');
                                  }, 1500);
                                }}
                                className="w-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold py-2 rounded-lg transition-colors"
                              >
                                + Adicionar
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Resumo Atualizado no Lado */}
                    <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border-2 border-orange-200">
                      <h4 className="font-bold text-gray-800 mb-3">📦 Resumo do Pedido</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm text-gray-700">
                          <span>{carrinho.reduce((total, item) => total + item.quantidade, 0)} itens no carrinho</span>
                          <span className="font-semibold">R$ {calcularSubtotal().toFixed(2)}</span>
                        </div>
                        {cupomAplicado && (
                          <div className="flex justify-between text-sm text-green-600">
                            <span>Desconto ({cupomAplicado.codigo})</span>
                            <span className="font-semibold">- R$ {calcularDesconto().toFixed(2)}</span>
                          </div>
                        )}
                        {embalagemReforcada && (
                          <div className="flex justify-between text-sm text-blue-600">
                            <span>Embalagem Reforçada</span>
                            <span className="font-semibold">+ R$ {precoEmbalagemReforcada.toFixed(2)}</span>
                          </div>
                        )}
                        {tipoEntrega === 'entrega' && (
                          <div className="flex justify-between text-sm text-blue-600">
                            <span>Frete</span>
                            <span className="font-semibold">+ R$ {valorFrete.toFixed(2)}</span>
                          </div>
                        )}
                        {tipoEntrega === 'retirada' && (
                          <div className="flex justify-between text-sm text-green-600">
                            <span>Frete (Retirada)</span>
                            <span className="font-semibold">Grátis</span>
                          </div>
                        )}
                        <div className="border-t pt-2 flex justify-between text-lg font-bold text-gray-800">
                          <span>Total:</span>
                          <span className="text-orange-600">R$ {calcularTotal().toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Benefícios de Adicionar Mais */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <p className="text-sm text-blue-700 font-semibold mb-2">💡 Por que adicionar mais produtos?</p>
                    <ul className="text-xs text-blue-600 space-y-1">
                      <li>• Aproveite o frete para comprar mais</li>
                      <li>• Experimente novos sabores</li>
                      <li>• Garanta estoque para sua festa</li>
                    </ul>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={voltarCheckout}
                      className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-lg transition-colors"
                    >
                      ← Voltar ao Carrinho
                    </button>
                    <button
                      onClick={avancarCheckout}
                      className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-3 rounded-lg transition-all shadow-lg hover:shadow-xl"
                    >
                      Ir para Pagamento →
                    </button>
                  </div>

                  {/* Link para pular */}
                  <div className="text-center mt-4">
                    <button
                      onClick={avancarCheckout}
                      className="text-gray-500 hover:text-gray-700 text-sm font-semibold underline"
                    >
                      Não quero adicionar mais produtos
                    </button>
                  </div>
                </>
              )}

              {/* ETAPA 3: PAGAMENTO */}
              {etapaCheckout === 'pagamento' && (
                <>
                  {/* Tipo de Entrega */}
                  <div className="mb-6">
                    <h3 className="font-bold text-lg text-gray-800 mb-3">🚚 Forma de Recebimento</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      {/* Entrega */}
                      <button
                        onClick={() => setTipoEntrega('entrega')}
                        className={`p-4 rounded-xl border-2 transition-all text-left ${
                          tipoEntrega === 'entrega'
                            ? 'border-blue-500 bg-blue-50 shadow-lg'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mt-1 ${
                            tipoEntrega === 'entrega' ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                          }`}>
                            {tipoEntrega === 'entrega' && <div className="w-3 h-3 bg-white rounded-full" />}
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-gray-800 mb-1">🚚 Entrega em Casa</p>
                            <p className="text-sm text-gray-600 mb-2">Receba no conforto da sua casa</p>
                            <p className="text-lg font-bold text-blue-600">+ R$ {valorFrete.toFixed(2)}</p>
                          </div>
                        </div>
                      </button>

                      {/* Retirada na Fábrica */}
                      <button
                        onClick={() => setTipoEntrega('retirada')}
                        className={`p-4 rounded-xl border-2 transition-all text-left relative ${
                          tipoEntrega === 'retirada'
                            ? 'border-green-500 bg-green-50 shadow-lg'
                            : 'border-gray-200 hover:border-green-300'
                        }`}
                      >
                        <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                          FRETE GRÁTIS
                        </div>
                        <div className="flex items-start gap-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mt-1 ${
                            tipoEntrega === 'retirada' ? 'border-green-500 bg-green-500' : 'border-gray-300'
                          }`}>
                            {tipoEntrega === 'retirada' && <div className="w-3 h-3 bg-white rounded-full" />}
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-gray-800 mb-1">🏭 Retirar na Fábrica</p>
                            <p className="text-sm text-gray-600 mb-2">Retire pessoalmente e economize</p>
                            <p className="text-lg font-bold text-green-600">Grátis</p>
                            <p className="text-xs text-gray-500 mt-2">
                              Segunda a Sexta: 8h às 17h
                            </p>
                          </div>
                        </div>
                      </button>
                    </div>

                    {tipoEntrega === 'retirada' && (
                      <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
                        <p className="font-bold text-green-800 mb-2">📍 Endereço para Retirada:</p>
                        <p className="text-green-700 mb-3">{enderecoFabrica}</p>
                        <div className="bg-white rounded-lg p-3 border border-green-200">
                          <p className="text-sm text-green-700 mb-2">
                            <strong>⏰ Horário de Funcionamento:</strong>
                          </p>
                          <ul className="text-xs text-green-600 space-y-1">
                            <li>• Segunda a Sexta: 8h às 17h</li>
                            <li>• Sábado: 8h às 12h</li>
                            <li>• Domingo e feriados: Fechado</li>
                          </ul>
                          <p className="text-xs text-green-600 mt-3">
                            💡 Pedidos prontos em 24-48h após confirmação do pagamento
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Dados do Cliente */}
                  <div className="mb-6">
                    <h3 className="font-bold text-lg text-gray-800 mb-4">👤 Seus Dados</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Nome completo *"
                        value={dadosCliente.nome}
                        onChange={(e) => setDadosCliente({...dadosCliente, nome: e.target.value})}
                        className="col-span-2 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none"
                      />
                      <input
                        type="tel"
                        placeholder="Telefone *"
                        value={dadosCliente.telefone}
                        onChange={(e) => setDadosCliente({...dadosCliente, telefone: e.target.value})}
                        className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none"
                      />
                      <input
                        type="email"
                        placeholder="E-mail"
                        value={dadosCliente.email}
                        onChange={(e) => setDadosCliente({...dadosCliente, email: e.target.value})}
                        className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none"
                      />
                      
                      {tipoEntrega === 'entrega' && (
                        <>
                          <input
                            type="text"
                            placeholder="CEP"
                            value={dadosCliente.cep}
                            onChange={(e) => setDadosCliente({...dadosCliente, cep: e.target.value})}
                            className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none"
                          />
                          <input
                            type="text"
                            placeholder="Endereço"
                            value={dadosCliente.endereco}
                            onChange={(e) => setDadosCliente({...dadosCliente, endereco: e.target.value})}
                            className="col-span-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none"
                          />
                          <input
                            type="text"
                            placeholder="Número"
                            value={dadosCliente.numero}
                            onChange={(e) => setDadosCliente({...dadosCliente, numero: e.target.value})}
                            className="col-span-2 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none"
                          />
                        </>
                      )}
                    </div>
                  </div>

                  {/* Campo de Observações */}
                  <div className="mb-6">
                    <h3 className="font-bold text-lg text-gray-800 mb-2">📝 Observações (Opcional)</h3>
                    <p className="text-sm text-gray-600 mb-3">Alguma informação importante? Deixe sua mensagem aqui:</p>
                    <textarea
                      placeholder="Ex: Preciso para o dia 20/03, pode embalar separado?, Sem cebola no recheio, etc..."
                      value={dadosCliente.observacoes}
                      onChange={(e) => setDadosCliente({...dadosCliente, observacoes: e.target.value})}
                      rows="4"
                      maxLength="500"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none resize-none"
                    />
                    <div className="flex justify-between items-center mt-2">
                      <p className="text-xs text-gray-500">
                        💡 Dicas: data de entrega, embalagem especial, pedidos urgentes...
                      </p>
                      <p className="text-xs text-gray-400">
                        {dadosCliente.observacoes.length}/500
                      </p>
                    </div>
                  </div>

                  {/* Opção de Embalagem Reforçada */}
                  <div className="mb-6">
                    <h3 className="font-bold text-lg text-gray-800 mb-3">📦 Opções de Embalagem</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Embalagem Padrão */}
                      <button
                        onClick={() => setEmbalagemReforcada(false)}
                        className={`p-4 rounded-xl border-2 transition-all text-left ${
                          !embalagemReforcada
                            ? 'border-orange-500 bg-orange-50 shadow-lg'
                            : 'border-gray-200 hover:border-orange-300'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mt-1 ${
                            !embalagemReforcada ? 'border-orange-500 bg-orange-500' : 'border-gray-300'
                          }`}>
                            {!embalagemReforcada && <div className="w-3 h-3 bg-white rounded-full" />}
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-gray-800 mb-1">📦 Embalagem Padrão</p>
                            <p className="text-sm text-gray-600 mb-2">Embalagem normal resistente para transporte local</p>
                            <p className="text-lg font-bold text-green-600">Grátis</p>
                          </div>
                        </div>
                      </button>

                      {/* Embalagem Reforçada */}
                      <button
                        onClick={() => setEmbalagemReforcada(true)}
                        className={`p-4 rounded-xl border-2 transition-all text-left relative ${
                          embalagemReforcada
                            ? 'border-blue-500 bg-blue-50 shadow-lg'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="absolute top-2 right-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                          RECOMENDADO
                        </div>
                        <div className="flex items-start gap-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mt-1 ${
                            embalagemReforcada ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                          }`}>
                            {embalagemReforcada && <div className="w-3 h-3 bg-white rounded-full" />}
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-gray-800 mb-1">📦 Embalagem Reforçada</p>
                            <p className="text-sm text-gray-600 mb-2">
                              Caixa dupla reforçada + papel bolha + lacre de segurança
                            </p>
                            <div className="flex items-baseline gap-2">
                              <p className="text-lg font-bold text-blue-600">
                                + R$ {precoEmbalagemReforcada.toFixed(2)}
                              </p>
                            </div>
                            <ul className="mt-2 space-y-1">
                              <li className="text-xs text-gray-600 flex items-center gap-1">
                                <span className="text-blue-500">✓</span> Proteção extra contra impactos
                              </li>
                              <li className="text-xs text-gray-600 flex items-center gap-1">
                                <span className="text-blue-500">✓</span> Ideal para transporte longo
                              </li>
                              <li className="text-xs text-gray-600 flex items-center gap-1">
                                <span className="text-blue-500">✓</span> Mantém crocância intacta
                              </li>
                            </ul>
                          </div>
                        </div>
                      </button>
                    </div>

                    {embalagemReforcada && (
                      <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <p className="text-sm text-blue-700">
                          <strong>✓ Embalagem Reforçada selecionada!</strong><br/>
                          Suas barquetes chegarão com proteção premium garantindo a crocância perfeita.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Forma de Pagamento */}
                  <div className="mb-6">
                    <h3 className="font-bold text-lg text-gray-800 mb-4">💳 Forma de Pagamento</h3>
                    <div className="space-y-3">
                      {/* PIX */}
                      <button
                        onClick={() => setMetodoPagamento('pix')}
                        className={`w-full p-4 rounded-xl border-2 transition-all ${
                          metodoPagamento === 'pix'
                            ? 'border-teal-500 bg-teal-50 shadow-lg'
                            : 'border-gray-200 hover:border-teal-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                            metodoPagamento === 'pix' ? 'border-teal-500 bg-teal-500' : 'border-gray-300'
                          }`}>
                            {metodoPagamento === 'pix' && <div className="w-3 h-3 bg-white rounded-full" />}
                          </div>
                          <div className="flex-1 text-left">
                            <p className="font-bold text-gray-800 flex items-center gap-2">
                              <span className="text-2xl">💚</span> PIX - Aprovação Imediata
                            </p>
                            <p className="text-sm text-gray-600">Pague com QR Code via Mercado Pago</p>
                          </div>
                        </div>
                      </button>

                      {/* Cartão de Crédito */}
                      <button
                        onClick={() => setMetodoPagamento('credito')}
                        className={`w-full p-4 rounded-xl border-2 transition-all ${
                          metodoPagamento === 'credito'
                            ? 'border-purple-500 bg-purple-50 shadow-lg'
                            : 'border-gray-200 hover:border-purple-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                            metodoPagamento === 'credito' ? 'border-purple-500 bg-purple-500' : 'border-gray-300'
                          }`}>
                            {metodoPagamento === 'credito' && <div className="w-3 h-3 bg-white rounded-full" />}
                          </div>
                          <div className="flex-1 text-left">
                            <p className="font-bold text-gray-800 flex items-center gap-2">
                              <span className="text-2xl">💳</span> Cartão de Crédito
                            </p>
                            <p className="text-sm text-gray-600">Parcele em até 3x sem juros - Mercado Pago</p>
                          </div>
                        </div>
                      </button>

                      {/* Cartão de Débito */}
                      <button
                        onClick={() => setMetodoPagamento('debito')}
                        className={`w-full p-4 rounded-xl border-2 transition-all ${
                          metodoPagamento === 'debito'
                            ? 'border-blue-500 bg-blue-50 shadow-lg'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                            metodoPagamento === 'debito' ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                          }`}>
                            {metodoPagamento === 'debito' && <div className="w-3 h-3 bg-white rounded-full" />}
                          </div>
                          <div className="flex-1 text-left">
                            <p className="font-bold text-gray-800 flex items-center gap-2">
                              <span className="text-2xl">💵</span> Cartão de Débito
                            </p>
                            <p className="text-sm text-gray-600">Pagamento à vista - Mercado Pago</p>
                          </div>
                        </div>
                      </button>
                    </div>

                    {/* Info Mercado Pago */}
                    <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
                      <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-xs">MP</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-blue-700 font-semibold mb-1">
                          🔒 Pagamento Seguro via Mercado Pago
                        </p>
                        <p className="text-xs text-blue-600">
                          Seus dados estão protegidos com criptografia de ponta a ponta
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Resumo Final */}
                  <div className="bg-gradient-to-br from-gray-50 to-orange-50 rounded-xl p-6 mb-6 border-2 border-orange-200">
                    <h4 className="font-bold text-gray-800 mb-4">💰 Resumo do Pedido</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-gray-700">
                        <span>Subtotal:</span>
                        <span className="font-semibold">R$ {calcularSubtotal().toFixed(2)}</span>
                      </div>
                      {cupomAplicado && (
                        <div className="flex justify-between text-green-600">
                          <span>Desconto ({cupomAplicado.codigo}):</span>
                          <span className="font-semibold">- R$ {calcularDesconto().toFixed(2)}</span>
                        </div>
                      )}
                      {embalagemReforcada && (
                        <div className="flex justify-between text-blue-600">
                          <span>Embalagem Reforçada:</span>
                          <span className="font-semibold">+ R$ {precoEmbalagemReforcada.toFixed(2)}</span>
                        </div>
                      )}
                      {tipoEntrega === 'entrega' ? (
                        <div className="flex justify-between text-blue-600">
                          <span>Frete:</span>
                          <span className="font-semibold">+ R$ {valorFrete.toFixed(2)}</span>
                        </div>
                      ) : (
                        <div className="flex justify-between text-green-600">
                          <span>Frete (Retirada na Fábrica):</span>
                          <span className="font-semibold">Grátis ✓</span>
                        </div>
                      )}
                      <div className="border-t-2 border-orange-300 pt-3 mt-3 flex justify-between text-xl font-bold text-gray-800">
                        <span>Total a Pagar:</span>
                        <span className="text-orange-600">R$ {calcularTotal().toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={voltarCheckout}
                      className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-lg"
                    >
                      ← Voltar
                    </button>
                    <button
                      onClick={finalizarCompra}
                      className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 rounded-lg"
                    >
                      ✅ Finalizar Pedido
                    </button>
                  </div>
                </>
              )}

              {/* ETAPA 4: CONFIRMAÇÃO */}
              {etapaCheckout === 'confirmacao' && (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={48} className="text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Pedido Enviado!</h3>
                  <p className="text-gray-600 mb-6">
                    Seu pedido foi enviado para nosso WhatsApp.<br/>
                    Em breve entraremos em contato para confirmar!
                  </p>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-700">
                      💬 Você será redirecionado para o WhatsApp para finalizar o pagamento.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Modal de Receitas */}
      {videoAberto && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-orange-500 to-red-600 text-white p-6 rounded-t-2xl z-10">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">📖 Receitas de Recheios</h2>
                <button 
                  onClick={() => setVideoAberto(false)} 
                  className="bg-white/20 hover:bg-white/30 rounded-full p-2"
                >
                  <X size={20} />
                </button>
              </div>
              <p className="text-orange-100 text-sm mt-2">Prepare recheios deliciosos para suas barquetes!</p>
            </div>

            <div className="p-6">
              {/* Filtro por Categoria */}
              <div className="flex gap-2 mb-6">
                <button 
                  onClick={() => setReceitasAberto('todas')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                    receitasAberto === 'todas' || !receitasAberto
                      ? 'bg-orange-500 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Todas
                </button>
                <button 
                  onClick={() => setReceitasAberto('salgado')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                    receitasAberto === 'salgado'
                      ? 'bg-orange-500 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  🧂 Salgados
                </button>
                <button 
                  onClick={() => setReceitasAberto('doce')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                    receitasAberto === 'doce'
                      ? 'bg-orange-500 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  🍰 Doces
                </button>
              </div>

              {/* Lista de Receitas */}
              <div className="space-y-6">
                {receitasRecheio
                  .filter(receita => 
                    !receitasAberto || 
                    receitasAberto === 'todas' || 
                    receita.categoria.toLowerCase() === receitasAberto
                  )
                  .map((receita) => (
                  <div key={receita.id} className="border-2 border-gray-200 rounded-xl p-6 hover:border-orange-300 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-1">{receita.nome}</h3>
                        <div className="flex gap-3 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {receita.tempo}
                          </span>
                          <span>• Rende: {receita.rendimento}</span>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        receita.categoria === 'Salgado' 
                          ? 'bg-orange-100 text-orange-700' 
                          : 'bg-pink-100 text-pink-700'
                      }`}>
                        {receita.categoria === 'Salgado' ? '🧂 Salgado' : '🍰 Doce'}
                      </span>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-bold text-gray-800 mb-2">📋 Ingredientes:</h4>
                      <ul className="space-y-1">
                        {receita.ingredientes.map((ingrediente, idx) => (
                          <li key={idx} className="text-gray-700 text-sm flex items-start gap-2">
                            <span className="text-orange-500">•</span>
                            {ingrediente}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-800 mb-2">👨‍🍳 Modo de Preparo:</h4>
                      <ol className="space-y-2">
                        {receita.modoPreparo.map((passo, idx) => (
                          <li key={idx} className="text-gray-700 text-sm flex gap-3">
                            <span className="font-bold text-orange-600 min-w-[24px]">{idx + 1}.</span>
                            <span>{passo}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="mt-4 pt-4 border-t bg-yellow-50 -mx-6 -mb-6 px-6 py-4 rounded-b-xl">
                      <p className="text-sm text-yellow-800">
                        <strong>💡 Dica:</strong> Recheie as barquetes apenas na hora de servir para manter a crocância!
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Botão WhatsApp */}
              <div className="mt-6 pt-6 border-t">
                <button
                  onClick={() => {
                    const mensagem = "Olá! Gostaria de mais receitas de recheio para barquetes! 🥐";
                    window.open(`https://wa.me/${whatsappNumero}?text=${encodeURIComponent(mensagem)}`, '_blank');
                  }}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg"
                >
                  <MessageCircle size={20} />
                  Pedir Mais Receitas pelo WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Informações PWA */}
      {appInstalado && (
        <div className="fixed bottom-20 right-4 bg-green-500 text-white p-4 rounded-lg shadow-2xl max-w-xs z-50 animate-bounce">
          <div className="flex items-center gap-3">
            <CheckCircle size={24} />
            <div>
              <p className="font-bold">App Instalado!</p>
              <p className="text-sm text-green-100">Agora você pode usar offline</p>
            </div>
            <button 
              onClick={() => setAppInstalado(false)}
              className="ml-auto"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CatalogoBarquetes;

/* 
===========================================
📱 CONFIGURAÇÃO PWA - SIGA ESTES PASSOS:
===========================================

1. CRIAR ARQUIVO: manifest.json (na raiz do projeto)
---------------------------------------------------
{
  "name": "Barquetes Mais Sabor",
  "short_name": "Barquetes",
  "description": "Catálogo de barquetes artesanais premium",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#f97316",
  "orientation": "portrait",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ],
  "categories": ["food", "shopping"],
  "screenshots": [
    {
      "src": "/screenshot1.png",
      "sizes": "540x720",
      "type": "image/png"
    }
  ]
}

2. CRIAR ARQUIVO: service-worker.js (na raiz do projeto)
--------------------------------------------------------
const CACHE_NAME = 'barquetes-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/static/css/main.css',
  '/static/js/main.js'
];

// Instalar Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

// Ativar Service Worker
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Interceptar requisições (estratégia: Network First)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request)
      .catch(() => caches.match(event.request))
  );
});

3. ADICIONAR NO index.html (dentro de <head>)
---------------------------------------------
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#f97316">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Barquetes">
<link rel="apple-touch-icon" href="/icon-192.png">

4. REGISTRAR SERVICE WORKER (no final do index.html, antes de </body>)
----------------------------------------------------------------------
<script>
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/service-worker.js')
        .then((registration) => {
          console.log('✅ PWA instalado:', registration);
        })
        .catch((error) => {
          console.log('❌ Erro ao instalar PWA:', error);
        });
    });
  }
</script>

5. CRIAR ÍCONES DO APP
---------------------
Você precisa criar 2 imagens PNG da logo:
- icon-192.png (192x192 pixels)
- icon-512.png (512x512 pixels)

Coloque na pasta public/ ou raiz do projeto.

6. TESTAR O PWA
--------------
1. Hospede o site em HTTPS (obrigatório para PWA)
2. Abra no Chrome mobile
3. Aparecerá banner "Adicionar à tela inicial"
4. Após instalar, o app funciona offline!

===========================================
✅ RECURSOS PWA IMPLEMENTADOS:
===========================================
✓ Instalação do app (botão "Instalar")
✓ Funciona offline
✓ Ícone na tela inicial
✓ Detecção de conexão online/offline
✓ Cache de recursos
✓ Notificações de status
✓ Interface standalone (sem barra do navegador)

*/ 