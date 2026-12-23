export type CodeReward = {
  name: string
  quantity?: number
}

export type RewardCode = {
  id: string
  code: string
  description: string
  rewards: CodeReward[]
  startsAt: string
  expiresAt: string
}

export type RewardCodeStatus = 'upcoming' | 'active' | 'expired'

const decemberStart = '2026-12-01T00:00:00-03:00'
const decemberEnd = '2026-12-31T23:59:59-03:00'

export const rewardCodes: RewardCode[] = [
  {
    id: 'lancamento-abismo',
    code: 'LANCAMENTOABISMO',
    description: 'Recompensas especiais de dezembro.',
    rewards: [
      { name: 'moedas', quantity: 2500 },
      { name: 'XP', quantity: 500 },
      { name: 'Poções de Cura', quantity: 3 },
    ],
    startsAt: decemberStart,
    expiresAt: decemberEnd,
  },
  {
    id: 'deploy-ofc-abismo',
    code: 'DEPLOYOFCABISMO',
    description: 'Recompensas especiais de dezembro.',
    rewards: [
      { name: 'moedas', quantity: 4000 },
      { name: 'XP', quantity: 650 },
      { name: 'Ovo de Brasa', quantity: 1 },
    ],
    startsAt: decemberStart,
    expiresAt: decemberEnd,
  },
  {
    id: 'o-abismo-natalino',
    code: 'OABISMONATALINO',
    description: 'Recompensas especiais de dezembro.',
    rewards: [
      { name: 'moedas', quantity: 3500 },
      { name: 'XP', quantity: 450 },
      { name: 'Poções de Cura Grande', quantity: 2 },
      { name: 'Poções de Cura', quantity: 3 },
    ],
    startsAt: decemberStart,
    expiresAt: decemberEnd,
  },
  {
    id: 'primeira-mineracao',
    code: 'PRIMEIRAMINERACAO',
    description: 'Recompensas especiais de dezembro.',
    rewards: [
      { name: 'moedas', quantity: 1500 },
      { name: 'XP', quantity: 300 },
      { name: 'Escoras de Madeira', quantity: 3 },
    ],
    startsAt: decemberStart,
    expiresAt: decemberEnd,
  },
  {
    id: 'musguinho-amigo',
    code: 'MUSGUINHOAMIGO',
    description: 'Recompensas especiais de dezembro.',
    rewards: [
      { name: 'Musguinho comum' },
      { name: 'moedas', quantity: 1000 },
      { name: 'XP', quantity: 250 },
    ],
    startsAt: decemberStart,
    expiresAt: decemberEnd,
  },
  {
    id: 'baio-aventureiro',
    code: 'BAIOAVENTUREIRO',
    description: 'Recompensas especiais de dezembro.',
    rewards: [
      { name: 'Baio do Campo' },
      { name: 'moedas', quantity: 1000 },
      { name: 'XP', quantity: 250 },
    ],
    startsAt: decemberStart,
    expiresAt: decemberEnd,
  },
  {
    id: 'luz-nas-profundas',
    code: 'LUZNASPROFUNDAS',
    description: 'Recompensas especiais de dezembro.',
    rewards: [
      { name: 'moedas', quantity: 1800 },
      { name: 'XP', quantity: 350 },
      { name: 'Pedras de Amolar', quantity: 2 },
    ],
    startsAt: decemberStart,
    expiresAt: decemberEnd,
  },
  {
    id: 'tesouro-oculto',
    code: 'TESOUROOCULTO',
    description: 'Recompensas especiais de dezembro.',
    rewards: [
      { name: 'moedas', quantity: 3000 },
      { name: 'XP', quantity: 400 },
      { name: 'Ovo de Musgo', quantity: 1 },
    ],
    startsAt: decemberStart,
    expiresAt: decemberEnd,
  },
  {
    id: 'forjado-abismo',
    code: 'FORJADOABISMO',
    description: 'Recompensas especiais de dezembro.',
    rewards: [
      { name: 'moedas', quantity: 4500 },
      { name: 'XP', quantity: 500 },
      { name: 'Liga Abissal', quantity: 1 },
    ],
    startsAt: decemberStart,
    expiresAt: decemberEnd,
  },
  {
    id: 'ultima-descida',
    code: 'ULTIMADESCIDA',
    description: 'Recompensas especiais de dezembro.',
    rewards: [
      { name: 'Tordilho Cinzento' },
      { name: 'moedas', quantity: 2000 },
      { name: 'XP', quantity: 350 },
    ],
    startsAt: decemberStart,
    expiresAt: decemberEnd,
  },
]

export function getRewardCodeStatus(code: RewardCode, now: Date = new Date()): RewardCodeStatus {
  const timestamp = now.getTime()
  if (timestamp < Date.parse(code.startsAt)) return 'upcoming'
  if (timestamp > Date.parse(code.expiresAt)) return 'expired'
  return 'active'
}
