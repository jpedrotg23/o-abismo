import { art } from '../assets'

export type CatalogItem = {
  name: string
  category: string
  rarity: 'Comum' | 'Incomum' | 'Raro' | 'Épico' | 'Lendário' | 'Mítico'
  path?: 'Indústria' | 'Fazenda'
  layer?: string
  origin?: string
  description: string
  image?: string
}

export const rarityColors: Record<CatalogItem['rarity'], string> = {
  Comum: '#C8C8C8', Incomum: '#5AC86E', Raro: '#5096FF', Épico: '#AA5AF0', Lendário: '#FFAA28', Mítico: '#FF466E',
}

export const items: CatalogItem[] = [
  { name: 'Martelo do Terremoto', category: 'Armas', rarity: 'Lendário', path: 'Indústria', layer: 'Camada 3', description: 'Arma lendária de dano em área associado a energia sísmica.', image: art.weapons.martelo },
  { name: 'Lâmina da Aurora Ígnea', category: 'Armas', rarity: 'Lendário', path: 'Indústria', layer: 'Camada 5', description: 'Arma lendária com onda de fogo.', image: art.weapons.lamina },
  { name: 'Arco da Tempestade', category: 'Armas', rarity: 'Lendário', path: 'Fazenda', description: 'Ataques elétricos capazes de atingir até quatro alvos.', image: art.weapons.arco },
  { name: 'Lança da Maré Gélida', category: 'Armas', rarity: 'Lendário', path: 'Fazenda', layer: 'Camada 4', description: 'Arma lendária que aplica lentidão.', image: art.weapons.lanca },
  { name: 'Punhos do Vazio', category: 'Armas', rarity: 'Mítico', description: 'Manoplas míticas com atração de alvos e roubo de vida.', image: art.weapons.punhos },
  { name: 'Martelo Abissal V', category: 'Armas', rarity: 'Épico', path: 'Indústria', description: 'Arma da linha de martelos abissais.' },
  { name: 'Espada das Marés V', category: 'Armas', rarity: 'Raro', path: 'Fazenda', description: 'Espada da linha das Marés.' },
  { name: 'Fragmento do Guardião', category: 'Materiais', rarity: 'Raro', layer: 'Camada 1', description: 'Material conhecido obtido em relação ao Guardião de Calcário.' },
  { name: 'Escama da Serpe', category: 'Materiais', rarity: 'Raro', layer: 'Camada 2', description: 'Material conhecido obtido em relação à Serpe dos Ecos.' },
  { name: 'Cristal do Colosso', category: 'Materiais', rarity: 'Épico', layer: 'Camada 3', description: 'Material associado ao Colosso da Fenda.' },
  { name: 'Pérola Abissal', category: 'Materiais', rarity: 'Épico', layer: 'Camada 4', description: 'Material associado às profundezas submarinas.' },
  { name: 'Coração Abissal', category: 'Materiais', rarity: 'Lendário', layer: 'Camada 5', description: 'Material conhecido relacionado ao Núcleo do Abismo.' },
  { name: 'Liga Abissal', category: 'Materiais', rarity: 'Lendário', description: 'Liga especial utilizada em equipamentos avançados.' },
  { name: 'Essência de Mana', category: 'Materiais', rarity: 'Raro', path: 'Fazenda', description: 'Essência associada aos sistemas mágicos da Fazenda.' },
  ...['Moeda Esquecida', 'Eco do Guardião', 'Escama Viva', 'Lente do Eco', 'Bússola Antiga', 'Coração de Cristal', 'Guelra do Leviatã', 'Olho do Núcleo'].map((name, i): CatalogItem => ({
    name, category: 'Relíquias', rarity: i > 5 ? 'Lendário' : 'Épico', description: 'Relíquia conhecida do catálogo de O Abismo.',
  })),
  ...['Ígneo', 'Glacial', 'Tempestade', 'Natural', 'Gravitacional'].map((name): CatalogItem => ({
    name: `Núcleo ${name}`, category: 'Núcleos', rarity: 'Épico', description: `Núcleo elemental ${name.toLowerCase()}.`,
  })),
  { name: 'Poção de cura', category: 'Consumíveis', rarity: 'Comum', description: 'Consumível conhecido de cura.' },
  { name: 'Tônico elemental', category: 'Consumíveis', rarity: 'Incomum', description: 'Consumível associado a efeitos elementais.' },
  { name: 'Pedra de afiação', category: 'Consumíveis', rarity: 'Comum', description: 'Consumível conhecido para manutenção.' },
  { name: 'Óleo de couro', category: 'Consumíveis', rarity: 'Comum', description: 'Consumível conhecido para manutenção.' },
  { name: 'Escora de madeira', category: 'Consumíveis', rarity: 'Comum', description: 'Consumível conhecido para construção.' },
  { name: 'Petisco de mana', category: 'Consumíveis', rarity: 'Incomum', description: 'Consumível conhecido associado à mana.' },
  { name: 'Carga de detonação', category: 'Consumíveis', rarity: 'Raro', description: 'Consumível conhecido de detonação.' },
]
