/**
 * VIA BIKE - BANCO DE DADOS DE PRODUTOS
 * 
 * Estrutura de cada produto:
 * {
 *   id: number,
 *   nome: string,
 *   categoria: "eletrica" | "convencional",
 *   preco: number,                 // Preço em Reais (Float)
 *   imagem_url: string,            // Link da imagem (Unsplash de alta qualidade)
 *   specs: {
 *     autonomia_km: number|null,   // Autonomia em km (somente para elétricas, null para convencionais)
 *     velocidades: number,         // Quantidade de marchas/velocidades
 *     aro: string|number,          // Tamanho do aro (ex: 29, 26, "700c")
 *     freio: string,               // Tipo de freio (ex: "Hidráulico a Disco", "V-Brake")
 *     peso: string                 // Peso com unidade (ex: "21kg", "12.5kg")
 *   },
 *   destaque: boolean              // Se true, aparece com selo de mais vendida / em destaque
 * }
 */

const products = [
  // --- BICICLETAS ELÉTRICAS ---
  {
    id: 1,
    nome: "Via Volt S-Series",
    categoria: "eletrica",
    preco: 8490.00,
    imagem_url: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=600&q=80",
    specs: {
      autonomia_km: 75,
      velocidades: 21,
      aro: 29,
      freio: "Hidráulico a Disco",
      peso: "21kg"
    },
    destaque: true
  },
  {
    id: 2,
    nome: "Via City E-100",
    categoria: "eletrica",
    preco: 5990.00,
    imagem_url: "https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?auto=format&fit=crop&w=600&q=80",
    specs: {
      autonomia_km: 50,
      velocidades: 7,
      aro: 26,
      freio: "Disco Mecânico",
      peso: "19.5kg"
    },
    destaque: false
  },
  {
    id: 3,
    nome: "Via Trail E-Xtreme",
    categoria: "eletrica",
    preco: 12800.00,
    imagem_url: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=600&q=80",
    specs: {
      autonomia_km: 90,
      velocidades: 12,
      aro: 29,
      freio: "Hidráulico ABS",
      peso: "23kg"
    },
    destaque: true
  },
  {
    id: 4,
    nome: "Via Cargo E-Pro",
    categoria: "eletrica",
    preco: 9200.00,
    imagem_url: "https://images.unsplash.com/photo-1502744688674-c619d1586c9e?auto=format&fit=crop&w=600&q=80",
    specs: {
      autonomia_km: 60,
      velocidades: 9,
      aro: 24,
      freio: "Disco Hidráulico",
      peso: "26kg"
    },
    destaque: false
  },
  {
    id: 5,
    nome: "Via Fold E-Mini",
    categoria: "eletrica",
    preco: 4790.00,
    imagem_url: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=600&q=80&sig=5", // modified sig to vary
    specs: {
      autonomia_km: 45,
      velocidades: 6,
      aro: 20,
      freio: "Disco Mecânico",
      peso: "18kg"
    },
    destaque: false
  },
  {
    id: 6,
    nome: "Via Cruise E-Sport",
    categoria: "eletrica",
    preco: 7990.00,
    imagem_url: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80&sig=6",
    specs: {
      autonomia_km: 80,
      velocidades: 10,
      aro: "700c",
      freio: "Hidráulico a Disco",
      peso: "20kg"
    },
    destaque: true
  },
  {
    id: 7,
    nome: "Via Tracker E-200",
    categoria: "eletrica",
    preco: 6890.00,
    imagem_url: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=600&q=80&sig=7",
    specs: {
      autonomia_km: 70,
      velocidades: 9,
      aro: 29,
      freio: "Hidráulico a Disco",
      peso: "21.5kg"
    },
    destaque: false
  },
  {
    id: 8,
    nome: "Via Volt Carbon Premium",
    categoria: "eletrica",
    preco: 18900.00,
    imagem_url: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=600&q=80&sig=8",
    specs: {
      autonomia_km: 110,
      velocidades: 12,
      aro: 29,
      freio: "Hidráulico Premium",
      peso: "17.5kg"
    },
    destaque: true
  },

  // --- BICICLETAS CONVENCIONAIS ---
  {
    id: 9,
    nome: "Via Urban Classic",
    categoria: "convencional",
    preco: 2490.00,
    imagem_url: "https://images.unsplash.com/photo-1482440308425-276ad0f28b19?auto=format&fit=crop&w=600&q=80",
    specs: {
      autonomia_km: null,
      velocidades: 3,
      aro: 28,
      freio: "V-Brake Interno",
      peso: "14kg"
    },
    destaque: false
  },
  {
    id: 10,
    nome: "Via Speed Carbon R-1",
    categoria: "convencional",
    preco: 9890.00,
    imagem_url: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=600&q=80",
    specs: {
      autonomia_km: null,
      velocidades: 22,
      aro: "700c",
      freio: "Hidráulico a Disco",
      peso: "8.2kg"
    },
    destaque: true
  },
  {
    id: 11,
    nome: "Via Mountain Pro 29",
    categoria: "convencional",
    preco: 4590.00,
    imagem_url: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=600&q=80&sig=11",
    specs: {
      autonomia_km: null,
      velocidades: 12,
      aro: 29,
      freio: "Disco Hidráulico",
      peso: "12.5kg"
    },
    destaque: true
  },
  {
    id: 12,
    nome: "Via Gravel Adventure",
    categoria: "convencional",
    preco: 6200.00,
    imagem_url: "https://images.unsplash.com/photo-1559348349-86f1f65817fe?auto=format&fit=crop&w=600&q=80",
    specs: {
      autonomia_km: null,
      velocidades: 11,
      aro: "700c",
      freio: "Disco Hidráulico",
      peso: "10.5kg"
    },
    destaque: false
  },
  {
    id: 13,
    nome: "Via BMX Street Master",
    categoria: "convencional",
    preco: 1890.00,
    imagem_url: "https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?auto=format&fit=crop&w=600&q=80&sig=13",
    specs: {
      autonomia_km: null,
      velocidades: 1,
      aro: 20,
      freio: "U-Brake Traseiro",
      peso: "11.2kg"
    },
    destaque: false
  },
  {
    id: 14,
    nome: "Via City Tour Cruiser",
    categoria: "convencional",
    preco: 2100.00,
    imagem_url: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80&sig=14",
    specs: {
      autonomia_km: null,
      velocidades: 7,
      aro: 26,
      freio: "V-Brake Alumínio",
      peso: "15kg"
    },
    destaque: false
  },
  {
    id: 15,
    nome: "Via Kids Action 24",
    categoria: "convencional",
    preco: 1490.00,
    imagem_url: "https://images.unsplash.com/photo-1502744688674-c619d1586c9e?auto=format&fit=crop&w=600&q=80&sig=15",
    specs: {
      autonomia_km: null,
      velocidades: 6,
      aro: 24,
      freio: "V-Brake",
      peso: "12kg"
    },
    destaque: false
  },
  {
    id: 16,
    nome: "Via Trail Sport MTB",
    categoria: "convencional",
    preco: 2790.00,
    imagem_url: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=600&q=80&sig=16",
    specs: {
      autonomia_km: null,
      velocidades: 21,
      aro: 29,
      freio: "Disco Mecânico",
      peso: "14.5kg"
    },
    destaque: false
  }
];
