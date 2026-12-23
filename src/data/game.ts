import { art } from '../assets'

export type Layer = {
  id: number
  name: string
  depth: string
  level: number
  terrains: string[]
  creatures: string[]
  boss: string
  dangers: string[]
  chests?: string
  npc?: string
  color: string
  image: string
}

export const layers: Layer[] = [
  { id: 1, name: 'Camada 1', depth: '0 a -120', level: 1, terrains: ['Terra', 'Arenito', 'Calcário', 'Rocha'], creatures: ['Rastejador', 'Casca-Dura'], boss: 'Guardião de Calcário', dangers: ['Barulho', 'Desabamento'], chests: 'Dois comuns e dois secretos', color: '#C79A62', image: art.layers[0] },
  { id: 2, name: 'Camada 2', depth: '-120 a -320', level: 8, terrains: ['Ardósia', 'Basalto'], creatures: ['Espreitador', 'Lumívoro'], boss: 'Serpe dos Ecos', dangers: ['Escuridão', 'Criaturas que reagem à luz'], chests: 'Dois comuns e dois secretos', npc: 'Bento Vagalume', color: '#A5B1BD', image: art.layers[1] },
  { id: 3, name: 'Abismo Luminoso', depth: '-320 a -520', level: 25, terrains: ['Basalto', 'Gelo'], creatures: ['Brumoso', 'Espreitador', 'Farolete'], boss: 'Colosso da Fenda', dangers: ['PvP', 'Ar tóxico', 'Gás', 'Cristais bioluminescentes', 'Ruínas', 'Elites'], chests: 'Dois comuns, dois de ruína e dois secretos', color: '#56D8DE', image: art.layers[2] },
  { id: 4, name: 'Fenda Submersa', depth: '-520 a -760', level: 45, terrains: ['Gelo', 'Sal'], creatures: ['Enguia Voltaica', 'Mordente', 'Farolete'], boss: 'Leviatã Submerso', dangers: ['PvP', 'Água', 'Fôlego', 'Pressão', 'Frio', 'Marés', 'Eletricidade'], color: '#75DFF5', image: art.layers[3] },
  { id: 5, name: 'Núcleo do Abismo', depth: '-760 a -1000', level: 70, terrains: ['Sal', 'Lava rachada'], creatures: ['Piscante', 'Sentinela Antiga'], boss: 'Núcleo Abissal', dangers: ['PvP', 'Gravidade anômala', 'Cristais de energia', 'Ruínas'], color: '#9A73DF', image: art.layers[4] },
]

export const bosses = [
  { name: 'Guardião de Calcário', layer: 'Camada 1', image: art.bosses[0] },
  { name: 'Serpe dos Ecos', layer: 'Camada 2', image: art.bosses[1] },
  { name: 'Colosso da Fenda', layer: 'Camada 3', image: art.bosses[2] },
  { name: 'Leviatã Submerso', layer: 'Camada 4', image: art.bosses[3] },
  { name: 'Núcleo Abissal', layer: 'Camada 5', image: art.bosses[4] },
]

export const controls = {
  pc: [
    ['WASD', 'Movimentação'], ['Espaço', 'Pular'], ['Shift', 'Correr'], ['Ctrl', 'Trava de câmera'],
    ['E', 'Interagir'], ['H', 'Segunda ação'], ['Clique esquerdo', 'Minerar / atacar'], ['G', 'Ataque pesado'],
    ['Q', 'Esquiva'], ['R', 'Bloqueio / parry'], ['T / B', 'Trava e troca de alvo'], ['Z / X / C', 'Núcleos'],
    ['V', 'Habilidade ultimate'], ['L', 'Trocar arma'], ['1–0', 'Barra rápida'], ['N', 'Inventário'],
    ['P', 'Personagem'], ['K', 'Aparência'], ['U', 'Habilidades'], ['J', 'Bestiário'], ['M', 'Missões'],
    ['Y', 'Jogadores'], [',', 'Minimapa'], ['Esc', 'Fechar'], ['F', 'Lanterna'],
  ] as [string, string][],
}
