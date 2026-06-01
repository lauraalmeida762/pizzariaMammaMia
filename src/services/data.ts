import { MenuItem, MenuItemCategory, PizzaSize, PizzaEdge, PromotionCoupon, PromotionCombo } from "../types";

export const MENU_ITEMS: MenuItem[] = [
  // Pizzas Tradicionais
  {
    id: "trad-margherita",
    name: "Margherita di Napoli",
    description: "Molho de tomate italiano artesanal, muçarela premium, fatias de tomate fresco, manjericão fresco e um fio de azeite extra virgem de oliva.",
    price: 42.00,
    category: MenuItemCategory.TRADICIONAL,
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=650&q=80",
    badge: "Mais Vendida",
    ingredients: ["Molho de tomate", "Muçarela", "Tomate fresco", "Manjericão", "Azeite extra virgem"],
    isPopular: true
  },
  {
    id: "trad-calabresa",
    name: "Calabresa do Nonno",
    description: "Molho de tomate especial, muçarela, linguiça calabresa artesanal defumada fatiada de alta qualidade, cebola roxa bem fininha e azeitonas pretas chilenas.",
    price: 45.00,
    category: MenuItemCategory.TRADICIONAL,
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=650&q=80",
    badge: "Clássico",
    ingredients: ["Molho de tomate", "Muçarela", "Calabresa artesanal", "Cebola roxa", "Azeitona preta"],
    isPopular: true
  },
  {
    id: "trad-quatro-queijos",
    name: "Quatro Queijos Supremo",
    description: "Molho de tomate artesanal, fusão harmônica entre muçarela, gorgonzola Dolce, provolone defumado e o legítimo Catupiry Original.",
    price: 48.00,
    category: MenuItemCategory.TRADICIONAL,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=650&q=80",
    ingredients: ["Molho de tomate", "Muçarela", "Gorgonzola Dolce", "Provolone", "Catupiry Original"],
    isPopular: false
  },
  {
    id: "trad-portuguesa",
    name: "Portuguesa Tradizionale",
    description: "Combinação rica de presunto cozido, muçarela, ovos cozidos picados, pimentões coloridos grelhados, ervilhas frescas, cebola e azeitonas.",
    price: 47.00,
    category: MenuItemCategory.TRADICIONAL,
    image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=650&q=80",
    ingredients: ["Presunto cozido", "Muçarela", "Ovo cozido", "Ervilhas", "Cebola", "Azeitonas"],
    isPopular: false
  },
  {
    id: "trad-frango-catupiry",
    name: "Frango com Catupiry",
    description: "Frango desfiado temperado com ervas finas da Toscana, sob uma cobertura farta do exclusivo Catupiry Original e um toque leve de orégano selvagem.",
    price: 46.00,
    category: MenuItemCategory.TRADICIONAL,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=650&q=80",
    badge: "Favorito do Público",
    ingredients: ["Frango desfiado", "Catupiry Original", "Muçarela", "Orégano selvagem"],
    isPopular: true
  },

  // Pizzas Especiais
  {
    id: "esp-parma-rucula",
    name: "Parma e Rúcula Selvagem",
    description: "Base de molho de tomate e muçarela, finalizada pós-forno com presunto de Parma fatiado ultrafino, folhas frescas de rúcula, lascas de queijo Grana Padano e redução de vinagre balsâmico modenense.",
    price: 58.00,
    category: MenuItemCategory.ESPECIAL,
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=650&q=80",
    badge: "Gourmet",
    ingredients: ["Presunto de Parma", "Rúcula", "Grana Padano", "Redução Balsâmica", "Muçarela"],
    isPopular: true
  },
  {
    id: "esp-burrata-pesto",
    name: "Burrata al Pesto Genovese",
    description: "Molho de tomate de San Marzano, muçarela de búfala fresca, coroado com uma burrata cremosa e fria no centro, pesto de manjericão da casa e pinolis crocantes.",
    price: 59.00,
    category: MenuItemCategory.ESPECIAL,
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eea50f6?auto=format&fit=crop&w=650&q=80",
    badge: "Chef's Special",
    ingredients: ["San Marzano", "Burrata cremosa", "Pesto artesanal", "Pinolis", "Tomate cereja confitado"],
    isPopular: true
  },
  {
    id: "esp-trufada-cogumelos",
    name: "Trifolati ai Funghi Trufados",
    description: "Combustão elegante de cogumelos frescos selecionados (shitake, shimeji e cogumelo de Paris) salteados no azeite, muçarela, azeite tartufado italiano e queijo pecorino ralado.",
    price: 62.00,
    category: MenuItemCategory.ESPECIAL,
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=650&q=80",
    ingredients: ["Shitake", "Shimeji", "Cogumelo de Paris", "Azeite trufado", "Pecorino Romano"],
    isPopular: false
  },
  {
    id: "esp-carbonara",
    name: "Carbonara di Roma",
    description: "Molho de queijo pecorino e parmesão, muçarela, pancetta defumada super crocante, finalizado com gemas de ovos caipiras pasteurizadas e pimenta do reino moída na hora.",
    price: 56.00,
    category: MenuItemCategory.ESPECIAL,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=650&q=80",
    ingredients: ["Pancetta defumada", "Gemas caipiras", "Pecorino e Parmesão", "Pimenta do reino"],
    isPopular: false
  },

  // Pizzas Doces
  {
    id: "doce-sensacao",
    name: "Dolce Sensação de Morango",
    description: "Deliciosa base de chocolate ao leite belga derretido, morangos frescos cortados e lascas fartas de chocolate branco alpino.",
    price: 45.00,
    category: MenuItemCategory.DOCE,
    image: "https://images.unsplash.com/photo-1613564834361-9436948817d1?auto=format&fit=crop&w=650&q=80",
    badge: "Doce Favorita",
    ingredients: ["Chocolate Belga", "Morangos frescos", "Chocolate branco alpino"],
    isPopular: true
  },
  {
    id: "doce-banana-doce-de-leite",
    name: "Banoffee della Mamma",
    description: "Doce de leite cremoso caramelizado, bananas fatiadas douradas ao forno, canela aromática salpicada e chantilly sedoso fresco.",
    price: 42.00,
    category: MenuItemCategory.DOCE,
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=650&q=80",
    ingredients: ["Doce de leite", "Banana fatiada", "Canela", "Chantilly"],
    isPopular: false
  },
  {
    id: "doce-nutella",
    name: "Nutella Magnífica",
    description: "A autêntica Nutella italiana espalhada generosamente pós-forno, coroada com avelãs torradas inteiras picadas e fios de morango.",
    price: 49.00,
    category: MenuItemCategory.DOCE,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=650&q=80",
    badge: "Irresistível",
    ingredients: ["Nutella", "Avelãs torradas", "Fios de morango"],
    isPopular: true
  },

  // Bebidas
  {
    id: "beb-refrigerante-lata",
    name: "Refrigerante em Lata (350ml)",
    description: "Selecione a opção de sua preferência: Coca-Cola, Coca Zero, Guaraná Antarctica ou Sprite super gelada.",
    price: 6.00,
    category: MenuItemCategory.BEBIDA,
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=650&q=80",
    ingredients: ["350ml", "Super gelado"]
  },
  {
    id: "beb-moretti",
    name: "Cerveja Italiana Birra Moretti",
    description: "Importada da Itália, estilo pale lager Premium com sabor equilibrado e maltado excelente para saborear com pizzas.",
    price: 18.00,
    category: MenuItemCategory.BEBIDA,
    image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=650&q=80",
    badge: "Importada",
    ingredients: ["Cerveja Premium", "330ml de tradição", "Teor 4.6%"]
  },
  {
    id: "beb-suco-laranja",
    name: "Suco Natural de Laranja (1L)",
    description: "Suco natural e espremido na hora com as melhores laranjas selecionadas. Sem adição de açúcar ou conservantes.",
    price: 14.00,
    category: MenuItemCategory.BEBIDA,
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=650&q=80",
    ingredients: ["Laranja pura espremida", "1 Litro", "Sem conservantes"]
  },

  // Sobremesas
  {
    id: "sob-tiramisu",
    name: "Tiramisu della Região",
    description: "Clássica sobremesa veneziana elaborada com biscoitos de champagne embebidos em expresso café forte, licor Amaretto e camadas sedosas de creme mascarpone e cacau importado 100%.",
    price: 22.00,
    category: MenuItemCategory.SOBREMESA,
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=650&q=80",
    badge: "Famoso",
    ingredients: ["Mascarpone legítimo", "Espresso forte", "Licor Amaretto", "Cacau 100%"]
  },
  {
    id: "sob-pannacotta",
    name: "Panna Cotta al Limone",
    description: "Delicada nata cozida aromatizada com fava de baunilha de Bourbon, finalizada com uma calda vibrante e refrescante de limão siciliano.",
    price: 18.00,
    category: MenuItemCategory.SOBREMESA,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=650&q=80",
    ingredients: ["Nata cozida fresca", "Favas de baunilha", "Calda de limão siciliano"]
  },
  {
    id: "sob-pistachio-gelato",
    name: "Gelato Croccante de Pistache",
    description: "Sorvete cremoso estilo gelato italiano elaborado com pistaches selecionados de Bronte, salpicado com pedacinhos de pistaches caramelizados e waffle crocante.",
    price: 16.00,
    category: MenuItemCategory.SOBREMESA,
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=650&q=80",
    ingredients: ["Pistache de Bronte", "Base cremosa de leite fresco", "Waffle artesanal"]
  }
];

export const PROMOTION_COUPONS: PromotionCoupon[] = [
  {
    code: "MAMMAMIA10",
    discountPercentage: 10,
    minPurchaseValue: 50,
    description: "R$ 10% de desconto em todo o cardápio! Válido para compras superiores a R$ 50."
  },
  {
    code: "DOMINGOU15",
    discountPercentage: 15,
    minPurchaseValue: 80,
    description: "Estilo de Domingo! 15% de desconto para compras acima de R$ 80 para encerrar a semana bem."
  },
  {
    code: "NONNO20",
    discountPercentage: 20,
    minPurchaseValue: 120,
    description: "Desconto de família! Ganhe 20% de desconto nas compras acima de R$ 120. Celebre!"
  }
];

export const PROMOTION_COMBOS: PromotionCombo[] = [
  {
    id: "combo-1",
    title: "Combo Tradizione Per Due",
    description: "O par perfeito para uma noite especial no sofá com quem você ama. Uma pizza tradicional à sua escolha mais 2 refrigerantes trincando de gelados.",
    price: 52.00,
    originalPrice: 57.00,
    badge: "Mais Vendido",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=650&q=80",
    itemsIncluded: ["1 Pizza Tradicional Grande", "2 Refrigerantes em Lata de 350ml"]
  },
  {
    id: "combo-2",
    title: "Trilogia di Mamma (Família)",
    description: "Sabor de sobra para reunir todos na mesa! Duas pizzas grandes (uma tradicional e uma especial) e um refrigerante de 1 litro espremido ou natural de uva.",
    price: 99.00,
    originalPrice: 117.00,
    badge: "Melhor Custo Benefício",
    image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=650&q=80",
    itemsIncluded: ["1 Pizza Tradicional Grande", "1 Pizza Especial Gourmet Grande", "1 Jarra de Suco Natural ou Refri Grande 1L"]
  },
  {
    id: "combo-3",
    title: "Dolce Vita Italiano",
    description: "Para os amantes de uma doce sobremesa pós-refeição. Uma maravilhosa Pizza Especial Grande acompanhada de um Tiramisu Clássico artesanal.",
    price: 72.00,
    originalPrice: 80.00,
    badge: "Especial Chef",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=650&q=80",
    itemsIncluded: ["1 Pizza de Categoria Especial", "1 Tiramisu della Região Inteiro"]
  }
];

export const REVIEWS = [
  {
    id: "rev-1",
    name: "Alessandro Silva",
    role: "Cliente Assíduo",
    comment: "A massa da MammaMia é verdadeiramente italiana! Longa fermentação que deixa a pizza super leve, crocante nas bordas e macia no centro. A Burrata com pesto é fora de série!",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "rev-2",
    name: "Giulia Bianchi",
    role: "Crítica Gastronômica",
    comment: "Ingredientes selecionados e importados de altíssima qualidade. O azeite trufado e o presunto de Parma trazem a sofisticação da Itália direto para o brasil. Recomendo muito!",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "rev-3",
    name: "Roberto Oliveira",
    role: "Fã de Pizza em Família",
    comment: "Eu e meus filhos pedimos todo final de semana. A entrega chega super rápida e a embalagem térmica preserva a pizza quentíssima e a borda recheada de catupiry intacta. Nota 10!",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80"
  }
];
