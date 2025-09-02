import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Mapeamento de produtos para imagens específicas
const imageMapping: { [key: string]: string } = {
  "Nike Air Max 90": "/imagensNike/nike-air-max-90-white.png",
  "Nike Air Force 1": "/imagensNike/nike-air-force-1-white.png",
  "Nike Dunk Low": "/imagensNike/nike-dunk-low-black.png",
  "Nike Blazer Mid": "/imagensNike/nike-blazer-mid-white.png",
  "Nike React Infinity Run": "/imagensNike/nike-react-infinity-run-black.png",
  "Nike Air Zoom Pegasus": "/imagensNike/nike-air-zoom-pegasus-blue.png",
  "Nike Revolution 6": "/imagensNike/nike-revolution-6-gray.png",
  "Nike Court Vision Low": "/imagensNike/nike-court-vision-low-white.png",
  "Nike Sportswear Club Fleece": "/imagensNike/nike-hoodie-black.png",
  "Nike Dri-FIT T-Shirt": "/imagensNike/nike-tshirt-white.png",
  "Nike Tech Fleece Joggers": "/imagensNike/nike-joggers-gray.png",
  "Nike Pro Shorts": "/imagensNike/nike-shorts-black.png",
  "Nike Sportswear Windrunner": "/imagensNike/nike-windrunner-blue.png",
  "Nike Academy Tracksuit": "/imagensNike/nike-tracksuit-navy.png",
  "Nike Heritage Backpack": "/imagensNike/nike-backpack-black.png",
  "Nike Brasilia Duffel Bag": "/imagensNike/nike-duffel-bag-gray.png",
  "Nike Classic Cap": "/imagensNike/nike-cap-black.png",
  "Nike Elite Socks": "/imagensNike/nike-socks-white.png",
  "Air Jordan 1 Low": "/imagensNike/jordan-1-low-chicago.png",
  "Air Jordan 4 Retro": "/imagensNike/jordan-4-white-cement.png",
  "Jordan Jumpman Logo Tee": "/imagensNike/jordan-tshirt-black.png",
  "Nike Air Max 270 Feminino": "/imagensNike/nike-air-max-270-pink.png",
  "Nike Pro Sports Bra": "/imagensNike/nike-sports-bra-black.png",
  "Nike Yoga Luxe Leggings": "/imagensNike/nike-leggings-black.png",
};

// Função para obter caminho da imagem
function getImagePath(productName: string): string {
  return imageMapping[productName] || "/imagensNike/nike-product-placeholder.png";
}

// Mock de produtos Nike divididos por categorias
const products = [
  // TÊNIS LIFESTYLE
  {
    name: "Nike Air Max 90",
    description:
      "Tênis icônico com tecnologia Air Max visível no calcanhar. Design clássico dos anos 90 com cabedal em couro e mesh para respirabilidade. Amortecimento excepcional para uso diário. Sola de borracha durável com padrão waffle para tração. Disponível em diversas cores. Perfeito para looks casuais e urbanos. Conforto incomparável para caminhadas longas.",
    category: "Tênis",
    price: 129.99,
    stock: 45,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Air Max 90"),
  },
  {
    name: "Nike Air Force 1",
    description:
      "O clássico atemporal que revolucionou o basquete e se tornou ícone da moda urbana. Cabedal em couro premium com perfurações para ventilação. Tecnologia Air-Sole no calcanhar para amortecimento. Sola de borracha com padrão circular para tração em quadras. Design limpo e versátil que combina com qualquer look. Disponível em tamanhos masculinos e femininos.",
    category: "Tênis",
    price: 119.99,
    stock: 60,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Air Force 1"),
  },
  {
    name: "Nike Dunk Low",
    description:
      "Tênis retrô inspirado no basquete universitário com design de duas cores contrastantes. Cabedal em couro com sobreposições para durabilidade. Colarinho baixo para liberdade de movimento. Sola de borracha com padrão de tração circular. Estilo vintage que voltou com força total. Ideal para colecionadores e amantes de sneakers.",
    category: "Tênis",
    price: 109.99,
    stock: 35,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Dunk Low"),
  },
  {
    name: "Nike Blazer Mid",
    description:
      "Tênis de basquete vintage com cano médio e design minimalista. Cabedal em couro com Swoosh clássico. Sola de borracha vulcanizada para aderência. Estilo retrô dos anos 70 que nunca sai de moda. Perfeito para looks casuais e streetwear. Conforto e estilo em um só produto.",
    category: "Tênis",
    price: 99.99,
    stock: 40,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Blazer Mid"),
  },

  // TÊNIS RUNNING
  {
    name: "Nike React Infinity Run",
    description:
      "Tênis de corrida com tecnologia Nike React para máximo retorno de energia. Flyknit no cabedal para ajuste como uma meia. Projetado para reduzir lesões durante a corrida. Amortecimento responsivo e durável. Ideal para corredores de todos os níveis. Disponível em cores vibrantes.",
    category: "Running",
    price: 159.99,
    stock: 30,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike React Infinity Run"),
  },
  {
    name: "Nike Air Zoom Pegasus",
    description:
      "O tênis de corrida mais popular da Nike com tecnologia Zoom Air. Amortecimento responsivo no antepé e calcanhar. Cabedal em mesh respirável. Sola de borracha durável. Perfeito para treinos diários e corridas longas. Conforto comprovado por milhões de corredores.",
    category: "Running",
    price: 139.99,
    stock: 50,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Air Zoom Pegasus"),
  },
  {
    name: "Nike Revolution 6",
    description:
      "Tênis de corrida para iniciantes com excelente custo-benefício. Amortecimento em espuma macia. Cabedal em mesh para respirabilidade. Sola de borracha com sulcos flexíveis. Ideal para caminhadas e corridas leves. Design moderno e confortável.",
    category: "Running",
    price: 79.99,
    stock: 80,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Revolution 6"),
  },
  {
    name: "Nike Court Vision Low",
    description:
      "Tênis inspirado no basquete com visual limpo e moderno. Cabedal em couro sintético. Sola de borracha com padrão de tração. Design versátil para uso casual. Conforto para o dia todo. Estilo atemporal que combina com tudo.",
    category: "Tênis",
    price: 89.99,
    stock: 55,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Court Vision Low"),
  },

  // ROUPAS MASCULINAS
  {
    name: "Nike Sportswear Club Fleece",
    description:
      "Moletom com capuz em fleece macio e confortável. Tecido escovado internamente para maior aquecimento. Bolso canguru frontal. Punhos e barra em ribana. Logo Nike bordado. Perfeito para dias frios e looks casuais. Disponível em várias cores.",
    category: "Roupas",
    price: 69.99,
    stock: 40,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Sportswear Club Fleece"),
  },
  {
    name: "Nike Dri-FIT T-Shirt",
    description:
      "Camiseta com tecnologia Dri-FIT que afasta o suor da pele. Tecido leve e respirável. Corte regular confortável. Logo Nike no peito. Ideal para treinos e uso casual. Secagem rápida. Disponível em diversas cores e tamanhos.",
    category: "Roupas",
    price: 34.99,
    stock: 100,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Dri-FIT T-Shirt"),
  },
  {
    name: "Nike Tech Fleece Joggers",
    description:
      "Calça de moletom em Tech Fleece, mais leve e quente que o fleece tradicional. Corte afilado moderno. Bolsos laterais com zíper. Punhos em ribana. Design minimalista e funcional. Perfeita para treinos e looks urbanos.",
    category: "Roupas",
    price: 89.99,
    stock: 35,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Tech Fleece Joggers"),
  },
  {
    name: "Nike Pro Shorts",
    description:
      "Shorts de compressão com tecnologia Dri-FIT. Tecido elástico que acompanha os movimentos. Cintura elástica confortável. Ideal para treinos intensos e esportes. Secagem rápida. Disponível em várias cores.",
    category: "Roupas",
    price: 39.99,
    stock: 60,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Pro Shorts"),
  },

  // ROUPAS FEMININAS
  {
    name: "Nike Sportswear Windrunner",
    description:
      "Jaqueta corta-vento icônica com design chevron. Tecido leve e resistente à água. Capuz ajustável. Bolsos laterais com zíper. Punhos elásticos. Perfeita para atividades ao ar livre. Estilo clássico da Nike.",
    category: "Roupas",
    price: 79.99,
    stock: 25,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Sportswear Windrunner"),
  },
  {
    name: "Nike Academy Tracksuit",
    description:
      "Conjunto de agasalho para treinos com jaqueta e calça. Tecido Dri-FIT para controle da umidade. Zíperes frontais. Bolsos laterais. Design esportivo moderno. Ideal para aquecimento e treinos. Disponível em várias cores.",
    category: "Roupas",
    price: 119.99,
    stock: 20,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Academy Tracksuit"),
  },

  // ACESSÓRIOS
  {
    name: "Nike Heritage Backpack",
    description:
      "Mochila clássica com compartimento principal espaçoso. Bolso frontal com zíper. Alças acolchoadas ajustáveis. Painel traseiro acolchoado. Logo Nike bordado. Ideal para escola, trabalho ou academia. Design atemporal e funcional.",
    category: "Acessórios",
    price: 49.99,
    stock: 30,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Heritage Backpack"),
  },
  {
    name: "Nike Brasilia Duffel Bag",
    description:
      "Bolsa esportiva com compartimento principal amplo. Bolso lateral para itens molhados. Alças de mão e tiracolo ajustável. Tecido durável e resistente. Perfeita para academia e viagens. Disponível em vários tamanhos.",
    category: "Acessórios",
    price: 39.99,
    stock: 40,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Brasilia Duffel Bag"),
  },
  {
    name: "Nike Classic Cap",
    description:
      "Boné clássico com aba curva e ajuste traseiro. Logo Nike bordado frontal. Tecido de algodão confortável. Design atemporal que combina com qualquer look. Proteção solar para atividades ao ar livre. Disponível em várias cores.",
    category: "Acessórios",
    price: 24.99,
    stock: 70,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Classic Cap"),
  },
  {
    name: "Nike Elite Socks",
    description:
      "Meias esportivas com tecnologia Dri-FIT. Acolchoamento estratégico para conforto. Suporte no arco do pé. Tecido respirável. Ideais para basquete e outros esportes. Durabilidade superior. Pack com 3 pares.",
    category: "Acessórios",
    price: 19.99,
    stock: 90,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Elite Socks"),
  },

  // PRODUTOS JORDAN
  {
    name: "Air Jordan 1 Low",
    description:
      "Tênis icônico da linha Jordan com design clássico em cano baixo. Cabedal em couro premium. Sola de borracha com padrão de tração circular. Tecnologia Air-Sole no calcanhar. Estilo atemporal que combina basquete e moda. Perfeito para colecionadores.",
    category: "Tênis",
    price: 149.99,
    stock: 25,
    prescription: false,
    manufacturer: "Jordan",
    image: getImagePath("Air Jordan 1 Low"),
  },
  {
    name: "Air Jordan 4 Retro",
    description:
      "Tênis lendário com design futurista dos anos 80. Cabedal em couro e mesh. Tecnologia Air visível no calcanhar. Detalhes em TPU nas laterais. Um dos modelos mais icônicos da história do basquete. Edição limitada para colecionadores.",
    category: "Tênis",
    price: 199.99,
    stock: 15,
    prescription: false,
    manufacturer: "Jordan",
    image: getImagePath("Air Jordan 4 Retro"),
  },
  {
    name: "Jordan Jumpman Logo Tee",
    description:
      "Camiseta com o icônico logo Jumpman. Tecido de algodão macio e confortável. Corte regular. Gola redonda. Estampa de alta qualidade. Essencial para fãs da marca Jordan. Disponível em várias cores.",
    category: "Roupas",
    price: 44.99,
    stock: 50,
    prescription: false,
    manufacturer: "Jordan",
    image: getImagePath("Jordan Jumpman Logo Tee"),
  },

  // PRODUTOS FEMININOS ESPECÍFICOS
  {
    name: "Nike Air Max 270 Feminino",
    description:
      "Tênis feminino com a maior unidade Air Max da Nike. Design moderno e futurista. Cabedal em mesh respirável. Amortecimento excepcional. Cores exclusivas para o público feminino. Conforto incomparável para uso diário.",
    category: "Tênis",
    price: 139.99,
    stock: 35,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Air Max 270 Feminino"),
  },
  {
    name: "Nike Pro Sports Bra",
    description:
      "Top esportivo com suporte médio para treinos. Tecnologia Dri-FIT para controle da umidade. Alças largas para conforto. Tecido elástico que acompanha os movimentos. Ideal para corrida, academia e yoga.",
    category: "Roupas",
    price: 49.99,
    stock: 45,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Pro Sports Bra"),
  },
  {
    name: "Nike Yoga Luxe Leggings",
    description:
      "Legging de yoga em tecido Infinalon macio e elástico. Cintura alta para maior cobertura. Tecnologia Dri-FIT. Sem costura lateral para conforto. Perfeita para yoga, pilates e treinos. Disponível em várias cores.",
    category: "Roupas",
    price: 79.99,
    stock: 40,
    prescription: false,
    manufacturer: "Nike",
    image: getImagePath("Nike Yoga Luxe Leggings"),
  },
];

async function main() {
  console.log("🌱 Iniciando seed do banco de dados Nike Store...");

  // Limpar dados existentes
  await prisma.product.deleteMany();
  console.log("🗑️ Dados existentes removidos");

  // Inserir produtos
  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log(`✅ ${products.length} produtos Nike inseridos com sucesso!`);

  // Mostrar estatísticas simples
  const totalProducts = await prisma.product.count();
  console.log(`\n📊 Total de produtos: ${totalProducts}`);

  // Mostrar distribuição por categoria
  const categories = await prisma.product.findMany({
    select: { category: true },
  });

  const categoryCount: { [key: string]: number } = {};
  categories.forEach((cat) => {
    categoryCount[cat.category] = (categoryCount[cat.category] || 0) + 1;
  });

  console.log("\n📊 Produtos por categoria:");
  Object.entries(categoryCount).forEach(([category, count]) => {
    console.log(`   ${category}: ${count} produtos`);
  });

  // Mostrar distribuição por fabricante
  const manufacturers = await prisma.product.findMany({
    select: { manufacturer: true },
  });

  const manufacturerCount: { [key: string]: number } = {};
  manufacturers.forEach((item) => {
    const manufacturerName = item.manufacturer || "Sem fabricante";
    manufacturerCount[manufacturerName] = (manufacturerCount[manufacturerName] || 0) + 1;
  });

  console.log("\n🏭 Produtos por fabricante:");
  Object.entries(manufacturerCount).forEach(([manufacturer, count]) => {
    console.log(`   ${manufacturer}: ${count} produtos`);
  });
}

main()
  .catch((e) => {
    console.error("❌ Erro durante o seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
