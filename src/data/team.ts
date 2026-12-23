import joaoAvatar from '../assets/o-abismo-assets/adm-1.jpeg'
import luizAvatar from '../assets/o-abismo-assets/adm-2.webp'

export type TeamMember = {
  displayName: string
  username: string | null
  role: string
  bio: string
  robloxProfileUrl: string | null
  avatarUrl: string | null
}

export const team: TeamMember[] = [
  {
    displayName: 'jota720',
    username: 'joaotg_23',
    role: 'Sócio • Desenvolvedor',
    bio: 'Sócio desenvolvedor de O Abismo.',
    robloxProfileUrl: 'https://www.roblox.com/pt/users/1427306348/profile',
    avatarUrl: joaoAvatar,
  },
  {
    displayName: 'bibbiz',
    username: 'LUIZINXDHX',
    role: 'Sócio • Desenvolvedor',
    bio: 'Sócio desenvolvedor de O Abismo.',
    robloxProfileUrl: 'https://www.roblox.com/pt/users/2440189514/profile',
    avatarUrl: luizAvatar,
  },
]
