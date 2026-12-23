import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ChevronRight, Menu, Search, Shield, Sword, X } from 'lucide-react'
import { controls, layers } from './data/game'
import { items, rarityColors, type CatalogItem } from './data/items'
import { publicConfig } from './config'
import { getRewardCodeStatus, rewardCodes, type RewardCode, type RewardCodeStatus } from './data/codes'
import { faqItems } from './data/faq'
import { reviews } from './data/reviews'
import { Copy, Check, AlertCircle, ExternalLink, Star, LoaderCircle } from 'lucide-react'
import { art } from './assets'
import { team } from './data/team'
import './App.css'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [
    ['/', 'Início'], ['/jogo', 'O jogo'], ['/camadas', 'Camadas'], ['/guia', 'Guia de itens'],
    ['/como-jogar', 'Como jogar'], ['/controles', 'Controles'], ['/galeria', 'Galeria'], ['/codigos', 'Códigos'], ['/novidades', 'Novidades'], ['/comunidade', 'Comunidade'], ['/desenvolvedores', 'Equipe'],
  ]
  return (
    <header className="site-header">
      <NavLink className="wordmark" to="/" aria-label="Página inicial de O Abismo" onClick={() => setOpen(false)}>
        <span className="wordmark-mark" /> O ABISMO
      </NavLink>
      <button className="menu-button" type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-label={open ? 'Fechar menu' : 'Abrir menu'}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'main-nav open' : 'main-nav'} aria-label="Navegação principal">
        {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
      </nav>
      {publicConfig.robloxGameUrl
        ? <a className="button button-small header-play" href={publicConfig.robloxGameUrl} target="_blank" rel="noopener noreferrer">Jogar agora</a>
        : <span className="header-play status-pill">Em preparação</span>}
    </header>
  )
}

function Footer() {
  return (
    <footer>
      <div className="footer-brand"><span className="wordmark-mark" /><strong>O ABISMO</strong><small>RPG de ação e exploração no Roblox</small></div>
      <nav aria-label="Navegação do rodapé">
        <NavLink to="/jogo">O jogo</NavLink><NavLink to="/camadas">Camadas</NavLink><NavLink to="/guia">Itens</NavLink>
        <NavLink to="/como-jogar">Como jogar</NavLink><NavLink to="/novidades">Novidades</NavLink><NavLink to="/codigos">Códigos</NavLink>
        <NavLink to="/desenvolvedores">Equipe</NavLink>
      </nav>
      <div className="footer-meta">
        <span>Experiência independente, sem vínculo oficial com a Roblox Corporation.</span>
        <NavLink to="/privacidade">Privacidade</NavLink><NavLink to="/termos">Termos</NavLink>
      </div>
    </footer>
  )
}

function Page({ title, eyebrow, cover, children }: { title: string; eyebrow?: string; cover?: string; children: React.ReactNode }) {
  useEffect(() => { document.title = `${title} — O Abismo` }, [title])
  return <main><section className={`page-heading${cover ? ' page-heading-cover' : ''}`}>
    {cover && <img className="page-heading-art" src={cover} alt="" fetchPriority="high" />}
    {cover && <div className="page-heading-overlay" />}
    <div className="page-heading-copy">{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1></div>
  </section>{children}</main>
}

function Home() {
  useEffect(() => { document.title = 'O Abismo — RPG de ação e exploração no Roblox' }, [])
  return (
    <main>
      <section className="hero">
        <img src={art.hero} alt="Aventureiro diante da entrada monumental de O Abismo" fetchPriority="high" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">RPG de ação e exploração no Roblox</p>
          <h1>O ABISMO</h1>
          <p className="hero-description">Desça por cinco camadas de mistérios, enfrente criaturas e chefes poderosos, descubra recursos e evolua seu personagem em uma jornada pelas profundezas.</p>
          <div className="hero-actions">
            {publicConfig.robloxGameUrl
              ? <a className="button" href={publicConfig.robloxGameUrl} target="_blank" rel="noopener noreferrer">Jogar agora <ChevronRight /></a>
              : <span className="button button-disabled" aria-disabled="true">Em breve <ChevronRight /></span>}
            <NavLink className="button button-secondary" to="/jogo">Conhecer o jogo</NavLink>
          </div>
        </div>
      </section>

      <section className="intro section">
        <div><p className="eyebrow">Conheça O Abismo</p><h2>Explore. Evolua. Resista.</h2></div>
        <p>Uma aventura subterrânea construída em torno da exploração, do combate e da progressão. Cada descida revela novos terrenos, equipamentos e desafios em equipe ou em solitário.</p>
      </section>

      <section className="section layer-feature">
        <div className="section-heading"><div><p className="eyebrow">Cinco camadas</p><h2>Explore as profundezas</h2></div><NavLink className="text-link" to="/camadas">Ver todas <ChevronRight /></NavLink></div>
        <div className="layer-grid">
          {layers.map(layer => (
            <NavLink className="layer-card" key={layer.id} to="/camadas" style={{ '--layer': layer.color } as React.CSSProperties}>
              <img src={layer.image} alt="" loading="lazy" /><div><span>Profundidade {layer.depth}</span><h3>{layer.name}</h3><small>Nível recomendado {layer.level}</small></div>
            </NavLink>
          ))}
        </div>
      </section>

      <section className="boss-feature section">
        <div className="boss-art"><img src={art.bosses[0]} alt="Guardião de Calcário" loading="lazy" /></div>
        <div className="boss-copy"><p className="eyebrow">Armas, chefes e descoberta</p><h2>Prepare-se para os chefes</h2><p>Cada arena representa uma conquista dentro da jornada pelas camadas. Estude o ambiente, reúna recursos e avance preparado.</p><NavLink className="text-link" to="/camadas">Conhecer as arenas <ChevronRight /></NavLink></div>
      </section>

      <section className="journey section">
        <div className="section-heading"><div><p className="eyebrow">Construa sua jornada</p><h2>A progressão é sua</h2></div></div>
        <div className="journey-grid">
          <article><Sword /><span>01</span><h3>Armas e domínio</h3><p>Desenvolva seu estilo entre martelos, espadas, lanças, arcos e manoplas.</p></article>
          <article><Shield /><span>02</span><h3>Equipamentos</h3><p>Monte conjuntos e raridades para enfrentar desafios cada vez maiores.</p></article>
          <article><div className="orbit" /><span>03</span><h3>Habilidades e núcleos</h3><p>Combine atributos, habilidades e poderes elementais em sua construção.</p></article>
        </div>
      </section>

      <section className="paths section">
        <div className="path industry" style={{ backgroundImage: `url(${art.industria})` }}><div><p>Indústria</p><h2>Forje seu avanço</h2><span>Fornalhas, metais, máquinas e equipamentos.</span></div></div>
        <div className="path farm" style={{ backgroundImage: `url(${art.fazenda})` }}><div><p>Fazenda</p><h2>Faça a energia crescer</h2><span>Campos, plantas, encantos e recursos naturais.</span></div></div>
      </section>

      <section className="companions section">
        <div><p className="eyebrow">Explore acompanhado</p><h2>Conquiste caminhos junto a aliados</h2><p>Organize grupos, procure companheiros e utilize montarias para ampliar sua jornada pelas profundezas.</p><NavLink className="text-link" to="/jogo">Ver a experiência <ChevronRight /></NavLink></div>
        <div className="companion-cards">
          {[art.companions.musguinho, art.companions.brasinha, art.companions.lumiposa].map((image, i) => <div key={['Musguinho', 'Brasinha', 'Lumiposa'][i]}><img src={image} alt={['Musguinho', 'Brasinha', 'Lumiposa'][i]} loading="lazy" /><span>{['Musguinho', 'Brasinha', 'Lumiposa'][i]}</span></div>)}
        </div>
      </section>

      <section className="final-cta"><p className="eyebrow">A jornada aguarda</p><h2>Conheça O Abismo</h2><NavLink className="button" to="/jogo">Começar a explorar</NavLink></section>
    </main>
  )
}

function GamePage() {
  return <Page title="O jogo" eyebrow="RPG de ação e exploração">
    <section className="game-overview section">
      <div className="game-lead"><h2>Uma jornada pelas profundezas</h2><p>Explore um mundo subterrâneo formado por cinco camadas, cada uma com novos terrenos, criaturas, recursos e chefes. Evolua seu personagem através de combate, mineração, equipamentos e habilidades.</p></div>
      <div className="stats-row"><div><strong>35</strong><span>Câmaras</span></div><div><strong>5</strong><span>Arenas de chefes</span></div><div><strong>19</strong><span>Missões principais</span></div></div>
    </section>
    <section className="world-banner section"><img src={art.cidade} alt="Cidade noturna na superfície de O Abismo" loading="lazy" /><div><p className="eyebrow">A superfície</p><h2>A cidade prepara a próxima descida</h2></div></section>
    <section className="feature-strip section">
      {[
        ['Exploração subterrânea', 'Atravesse cinco ambientes com perigos, recursos e descobertas próprias.'],
        ['Combate e chefes', 'Enfrente criaturas e prepare-se para encontros em arenas distintas.'],
        ['Equipamentos', 'Evolua armas, armaduras e acessórios com raridades diferentes.'],
        ['Indústria e Fazenda', 'Combine caminhos complementares de fabricação e cultivo.'],
        ['Sozinho ou em grupo', 'Explore em sua própria jornada ou ao lado de outros jogadores.'],
      ].map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
    </section>
  </Page>
}

function LayersPage() {
  return <Page title="Camadas" eyebrow="A descida">
    <div className="layers-page section">{layers.map(layer => (
      <article className="layer-detail" key={layer.id} style={{ '--layer': layer.color } as React.CSSProperties}>
        <img src={layer.image} alt={`Arte conceitual de ${layer.name}`} loading="lazy" />
        <div className="layer-detail-copy">
          <p className="eyebrow">Profundidade {layer.depth}</p><h2>{layer.name}</h2>
          <div className="level-line"><span>Nível recomendado</span><strong>{layer.level}</strong></div>
          <dl>
            <div><dt>Terrenos</dt><dd>{layer.terrains.join(', ')}</dd></div>
            <div><dt>Criaturas</dt><dd>{layer.creatures.join(', ')}</dd></div>
            <div><dt>Chefe</dt><dd>{layer.boss}</dd></div>
            <div><dt>Perigos</dt><dd>{layer.dangers.join(', ')}</dd></div>
            {layer.chests && <div><dt>Baús</dt><dd>{layer.chests}</dd></div>}
            {layer.npc && <div><dt>NPC</dt><dd>{layer.npc}</dd></div>}
          </dl>
        </div>
      </article>
    ))}</div>
  </Page>
}

function ItemGuide() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Todas')
  const [rarity, setRarity] = useState('Todas')
  const [path, setPath] = useState('Todos')
  const [layer, setLayer] = useState('Todas')
  const filtered = useMemo(() => items.filter((item: CatalogItem) =>
    (!query || item.name.toLowerCase().includes(query.toLowerCase())) &&
    (category === 'Todas' || item.category === category) &&
    (rarity === 'Todas' || item.rarity === rarity) &&
    (path === 'Todos' || item.path === path) &&
    (layer === 'Todas' || item.layer === layer)
  ), [query, category, rarity, path, layer])
  const select = (label: string, value: string, values: string[], setter: (v: string) => void) => (
    <label>{label}<select value={value} onChange={e => setter(e.target.value)}><option>{values[0]}</option>{values.slice(1).map(v => <option key={v}>{v}</option>)}</select></label>
  )
  return <Page title="Guia de itens" eyebrow="Catálogo" cover={art.covers.catalog}>
    <section className="catalog section">
      <div className="catalog-toolbar">
        <label className="search-box">Pesquisar por nome<div><Search /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Ex.: Martelo do Terremoto" /></div></label>
        {select('Categoria', category, ['Todas', 'Armas', 'Armaduras', 'Picaretas', 'Acessórios', 'Relíquias', 'Núcleos', 'Materiais', 'Consumíveis', 'Companheiros', 'Montarias', 'Cosméticos'], setCategory)}
        {select('Raridade', rarity, ['Todas', 'Comum', 'Incomum', 'Raro', 'Épico', 'Lendário', 'Mítico'], setRarity)}
        {select('Caminho', path, ['Todos', 'Indústria', 'Fazenda'], setPath)}
        {select('Camada', layer, ['Todas', 'Camada 1', 'Camada 2', 'Camada 3', 'Camada 4', 'Camada 5'], setLayer)}
      </div>
      <p className="results-count">{filtered.length} {filtered.length === 1 ? 'item encontrado' : 'itens encontrados'}</p>
      {filtered.length ? <div className="item-grid">{filtered.map(item => (
        <article className="item-card" key={item.name} style={{ '--rarity': rarityColors[item.rarity] } as React.CSSProperties}>
          <div className="item-icon">{item.image ? <img src={item.image} alt={item.name} loading="lazy" /> : <Sword />}</div><div className="item-card-body"><div><span>{item.category}</span><small>{item.rarity}</small></div><h3>{item.name}</h3><p>{item.description}</p>{item.path && <b>{item.path}</b>}{item.layer && <b>{item.layer}</b>}</div>
        </article>
      ))}</div> : <div className="empty-state"><Search /><h2>Nenhum item encontrado</h2><p>Tente ajustar a pesquisa ou remover um filtro.</p><button className="button button-secondary" onClick={() => { setQuery(''); setCategory('Todas'); setRarity('Todas'); setPath('Todos'); setLayer('Todas') }}>Limpar filtros</button></div>}
    </section>
  </Page>
}

function HowToPlay() {
  const steps = ['Conheça o Velho Tobias e conclua o tutorial', 'Utilize a picareta para minerar', 'Utilize a lanterna quando necessário', 'Venda os minérios para Dona Quilate', 'Evolua seu equipamento e sua base', 'Utilize o cofre para proteger recursos', 'Ative os postos de retorno', 'Explore novas profundidades', 'Prepare-se para os chefes']
  return <Page title="Como jogar" eyebrow="Guia de sobrevivência" cover={art.covers.howToPlay}>
    <section className="section how-grid"><div className="steps">{steps.map((step, i) => <article key={step}><span>{String(i + 1).padStart(2, '0')}</span><p>{step}</p></article>)}</div>
      <aside><h2>Dicas importantes</h2><ul><li>O barulho da mineração atrai criaturas.</li><li>Algumas criaturas reagem à luz.</li><li>A morte no Abismo pode fazer minérios e materiais de chefes caírem.</li><li>Armas e armaduras permanecem com o jogador.</li><li>Jogadores abaixo do nível 20 possuem proteção contra PvP.</li></ul></aside>
    </section>
    <section className="progression section"><p className="eyebrow">Progressão</p><h2>Construa seu personagem</h2><div className="progression-grid"><article><strong>70</strong><h3>Nível máximo</h3></article><article><h3>Atributos</h3><p>Força, Agilidade e Vida.</p></article><article><h3>Árvore de habilidades</h3><p>Combatente, Explorador e Minerador.</p></article><article><h3>Domínio</h3><p>Progressão por tipo de arma.</p></article><article><h3>Ascensão</h3><p>Bônus de experiência.</p></article></div></section>
  </Page>
}

function ControlsPage() {
  return <Page title="Controles" eyebrow="Comandos" cover={art.covers.controls}>
    <section className="section controls-layout">
      <div><p className="eyebrow">PC</p><h2>Teclado e mouse</h2><div className="controls-grid">{controls.pc.map(([key, action]) => <div key={key}><kbd>{key}</kbd><span>{action}</span></div>)}</div></div>
      <aside><p className="eyebrow">Montarias</p><h2>Apito de Montaria</h2><p>Use o apito para chamar e interagir com sua montaria. A posição exata dos controles pode variar conforme o dispositivo e as configurações do Roblox.</p></aside>
    </section>
    <section className="section platform-grid"><article><p className="eyebrow">Celular e tablet</p><h2>Controles pela tela</h2><p>Joystick, botões padrão do Roblox, corrida, luz, esquiva, ataque pesado, bloqueio, alvo, troca de alvo, núcleos equipados e interação por toque.</p><small>Guia visual simplificado; não representa posições arbitrárias da interface.</small></article><article><p className="eyebrow">Gamepad</p><h2>Compatibilidade não confirmada</h2><p>Não há botão dedicado confirmado para correr ou para a lanterna, e algumas funções dependem dos menus da interface.</p></article></section>
  </Page>
}

function UpdatesPage() {
  return <Page title="Novidades" eyebrow="Atualizações" cover={art.covers.updates}><section className="section empty-publication"><div className="empty-icon">01</div><div><p className="eyebrow">Sem publicações confirmadas</p><h2>Novidades aguardando aprovação</h2><p>Nada será anunciado publicamente até que a equipe confirme uma atualização. Esta página está preparada para receber novas entradas por dados estruturados.</p></div></section></Page>
}

function CodesPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [copyErrorId, setCopyErrorId] = useState<string | null>(null)
  const [copyingId, setCopyingId] = useState<string | null>(null)
  const [currentTime, setCurrentTime] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(new Date()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  const copyWithFallback = (code: string) => {
    const previousFocus = document.activeElement
    const textarea = document.createElement('textarea')
    textarea.value = code
    textarea.setAttribute('readonly', '')
    textarea.setAttribute('aria-hidden', 'true')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    try {
      textarea.focus()
      textarea.select()
      if (!document.execCommand('copy')) throw new Error('Clipboard copy command failed')
    } finally {
      textarea.remove()
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }

  const copyCode = async (id: string, code: string) => {
    setCopiedId(null)
    setCopyErrorId(null)
    setCopyingId(id)
    try {
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable')
        await navigator.clipboard.writeText(code)
      } catch {
        copyWithFallback(code)
      }
      setCopiedId(id)
      window.setTimeout(() => setCopiedId(current => current === id ? null : current), 2400)
    } catch {
      setCopyErrorId(id)
      window.setTimeout(() => setCopyErrorId(current => current === id ? null : current), 2400)
    } finally {
      setCopyingId(null)
    }
  }

  const codesByStatus = rewardCodes.reduce<Record<RewardCodeStatus, RewardCode[]>>((groups, item) => {
    groups[getRewardCodeStatus(item, currentTime)].push(item)
    return groups
  }, { upcoming: [], active: [], expired: [] })

  const formatDate = (date: string) => new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))

  const renderCodeCard = (item: RewardCode, status: RewardCodeStatus) => (
    <article className={`code-card${status === 'expired' ? ' expired' : status === 'upcoming' ? ' upcoming' : ''}`} key={item.id}>
      <div className="code-status">
        <span>{status === 'active' ? 'Ativo' : status === 'expired' ? 'Expirado' : 'Em breve'}</span>
        <small>Até {formatDate(item.expiresAt)} · Brasília</small>
      </div>
      <code>{item.code}</code>
      <p className="code-description">{item.description}</p>
      <ul className="code-rewards">
        {item.rewards.map((reward, index) => (
          <li key={`${item.id}-reward-${index}`}>
            {reward.quantity !== undefined ? `${new Intl.NumberFormat('pt-BR').format(reward.quantity)} ` : ''}
            {reward.name}
          </li>
        ))}
      </ul>
      <button
        className="button code-copy"
        type="button"
        onClick={() => copyCode(item.id, item.code)}
        disabled={copyingId === item.id}
        aria-live="polite"
      >
        {copyingId === item.id ? <><LoaderCircle className="code-copy-loading" /> Copiando...</> :
          copiedId === item.id ? <><Check /> Código copiado</> :
            copyErrorId === item.id ? <><AlertCircle /> Falha ao copiar</> :
              <><Copy /> Copiar código</>}
      </button>
      {copyErrorId === item.id && <p className="code-copy-error" role="status">A cópia automática falhou. Você pode selecionar o código e tentar novamente.</p>}
    </article>
  )

  const renderCodeSection = (status: RewardCodeStatus, eyebrow: string, title: string) => {
    const codes = codesByStatus[status]
    if (!codes.length) return null
    return (
      <section className={`section codes-section${status === 'expired' ? ' expired-section' : ''}`}>
        <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div></div>
        <div className="codes-grid">{codes.map(item => renderCodeCard(item, status))}</div>
      </section>
    )
  }

  return <Page title="Códigos de Recompensa" eyebrow="Resgates">
    <section className="codes-intro section">
      <div><p className="eyebrow">Códigos oficiais de dezembro</p><h2>Recompensas para sua próxima descida</h2></div>
      <div className="codes-campaign">
        <p>Válidos de <strong>01/12/2026 às 00h00</strong> até <strong>31/12/2026 às 23h59</strong>, no horário de Brasília.</p>
        <p>Cada código pode ser resgatado uma única vez por jogador. Não há limite global de resgates.</p>
      </div>
    </section>
    <section className="section code-redemption">
      <div><p className="eyebrow">Resgate dentro do jogo</p><h2>Como usar seu código</h2></div>
      <ol>
        <li>Entre no jogo O Abismo no Roblox.</li>
        <li>Abra o Menu dentro do jogo.</li>
        <li>Selecione a opção Códigos.</li>
        <li>Digite ou cole o código desejado.</li>
        <li>Confirme o resgate.</li>
      </ol>
      <p>O resgate acontece dentro do jogo, não diretamente neste site. Cada código só pode ser usado uma vez por conta.</p>
      <p>Se você já tiver uma das montarias, o jogo aplica a regra alternativa correspondente; não há garantia de receber uma montaria duplicada.</p>
    </section>
    {renderCodeSection('active', 'Ativos', 'Códigos disponíveis')}
    {renderCodeSection('upcoming', 'Em breve', 'Códigos programados')}
    {renderCodeSection('expired', 'Histórico', 'Códigos expirados')}
  </Page>
}

function DevelopersPage() {
  return <Page title="Equipe" eyebrow="Desenvolvedores">
    <section className="team-grid section">
      {team.map(member => (
        <article className="team-card" key={member.displayName}>
          <div className="team-avatar">
            {member.avatarUrl
              ? <img src={member.avatarUrl} alt={`Avatar de ${member.displayName}`} />
              : <div className="roblox-avatar-placeholder" aria-label="Foto do desenvolvedor ainda não disponível"><span>R</span></div>}
          </div>
          <div className="team-card-body">
            <p className="eyebrow">{member.role}</p>
            <h2>{member.displayName}</h2>
            <p className="team-username">{member.username ? `@${member.username}` : 'Perfil em breve'}</p>
            <p>{member.bio}</p>
            {member.robloxProfileUrl
              ? <a className="button button-secondary" href={member.robloxProfileUrl} target="_blank" rel="noopener noreferrer"><span className="roblox-mark" aria-hidden="true">R</span> Ver perfil no Roblox <ExternalLink /></a>
              : <span className="team-profile-neutral"><span className="roblox-mark" aria-hidden="true">R</span> Perfil em breve</span>}
          </div>
        </article>
      ))}
    </section>
  </Page>
}

function GalleryPage() {
  const groups = [
    { title: 'Mundo e camadas', items: [
      ['Camada 1', art.layers[0]], ['Camada 2', art.layers[1]], ['Abismo Luminoso', art.layers[2]],
      ['Fenda Submersa', art.layers[3]], ['Núcleo do Abismo', art.layers[4]],
    ] },
    { title: 'Chefes', items: [
      ['Guardião de Calcário', art.bosses[0]], ['Serpe dos Ecos', art.bosses[1]], ['Colosso da Fenda', art.bosses[2]],
      ['Leviatã Submerso', art.bosses[3]], ['Núcleo Abissal', art.bosses[4]],
    ] },
    { title: 'Criaturas', items: [
      ['Rastejador', art.creatures.rastejador], ['Casca-Dura', art.creatures.cascaDura], ['Espreitador', art.creatures.espreitador],
      ['Lumívoro', art.creatures.lumivoro], ['Brumoso', art.creatures.brumoso], ['Farolete', art.creatures.farolete],
      ['Enguia Voltaica', art.creatures.enguia], ['Mordente', art.creatures.mordente], ['Piscante', art.creatures.piscante],
      ['Sentinela Antiga', art.creatures.sentinela], ['Vulto Noturno', art.creatures.vulto], ['Rastejo da Noite', art.creatures.rastejo],
    ] },
    { title: 'Armas', items: [
      ['Martelo do Terremoto', art.weapons.martelo], ['Lâmina da Aurora Ígnea', art.weapons.lamina],
      ['Arco da Tempestade', art.weapons.arco], ['Lança da Maré Gélida', art.weapons.lanca], ['Punhos do Vazio', art.weapons.punhos],
    ] },
    { title: 'Companheiros', items: [
      ['Musguinho', art.companions.musguinho], ['Brasinha', art.companions.brasinha], ['Lumiposa', art.companions.lumiposa],
    ] },
    { title: 'Montarias', items: [
      ['Baio do Campo', art.mounts.baio], ['Tordilho Cinzento', art.mounts.tordilho], ['Alazão de Brasa', art.mounts.alazao],
      ['Malhado da Campina', art.mounts.malhado], ['Corcel Meia-Noite', art.mounts.corcelMeiaNoite],
      ['Pintado de Musgo', art.mounts.pintado], ['Corcel de Ferro', art.mounts.corcelFerro],
      ['Corcel Rúnico', art.mounts.corcelRunico], ['Sombra do Abismo', art.mounts.sombra],
    ] },
    { title: 'Cidade e caminhos', items: [
      ['Cidade Noturna', art.cidade], ['Caminho da Indústria', art.industria], ['Caminho da Fazenda', art.fazenda],
    ] },
  ]
  return <Page title="Galeria" eyebrow="Artes oficiais">
    {groups.map(group => <section className="gallery-section section" key={group.title}>
      <div className="section-heading"><div><p className="eyebrow">Coleção</p><h2>{group.title}</h2></div></div>
      <div className={`gallery-grid gallery-${group.items.length}`}>
        {group.items.map(([name, image]) => <article className="gallery-card" key={name}>
          <img src={image} alt={name} loading="lazy" /><div><h3>{name}</h3></div>
        </article>)}
      </div>
    </section>)}
  </Page>
}

function CommunityPage() {
  const feedbackActions = [
    { title: 'Enviar uma dúvida', description: 'Pergunte à equipe sobre o jogo ou a jornada.' },
    { title: 'Avaliar a experiência', description: 'Compartilhe sua opinião sobre O Abismo.' },
    { title: 'Enviar sugestão', description: 'Envie comentários e propostas para melhorias.' },
    { title: 'Reportar um bug', description: 'Informe o problema, a plataforma e os passos para reproduzi-lo.' },
  ]

  return <Page title="Comunidade e Feedback" eyebrow="Dúvidas e contato" cover={art.covers.community}>
    <section className="section faq-section">
      <div className="section-heading"><div><p className="eyebrow">Perguntas frequentes</p><h2>Dúvidas sobre o jogo</h2></div></div>
      <div className="faq-list">{faqItems.map((item, index) => (
        <details key={item.question} open={index === 0}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}</div>
      {publicConfig.feedbackFormUrl
        ? <a className="text-link faq-contact" href={publicConfig.feedbackFormUrl} target="_blank" rel="noopener noreferrer">Não encontrou sua resposta? Envie sua dúvida <ExternalLink /></a>
        : <p className="faq-contact neutral-contact">Não encontrou sua resposta? Configure o endereço do formulário oficial da equipe para receber dúvidas.</p>}
    </section>
    <section className="section review-section">
      <div className="section-heading"><div><p className="eyebrow">Avaliações</p><h2>Opiniões da comunidade</h2></div></div>
      {reviews.length ? <div className="review-grid">{reviews.map(review => (
        <article className="review-card" key={review.id}>
          <div className="review-stars" aria-label={`${review.rating} de 5 estrelas`}>{[1,2,3,4,5].map(star => <Star key={star} fill={star <= review.rating ? 'currentColor' : 'none'} />)}</div>
          <p>{review.comment}</p><small>{review.displayName} · {new Date(`${review.publishedAt}T12:00:00`).toLocaleDateString('pt-BR')}</small>
        </article>
      ))}</div> : <div className="reviews-empty"><Star /><p>As avaliações aprovadas pela equipe aparecerão nesta área.</p></div>}
    </section>
    <section className="section feedback-actions">
      <div className="section-heading"><div><p className="eyebrow">Envie seu feedback</p><h2>Escolha o assunto</h2></div></div>
      <div className="feedback-grid">{feedbackActions.map(action => (
        <article key={action.title}>
          <h3>{action.title}</h3><p>{action.description}</p>
          {publicConfig.feedbackFormUrl
            ? <a className="button button-secondary" href={publicConfig.feedbackFormUrl} target="_blank" rel="noopener noreferrer">Abrir formulário <ExternalLink /></a>
            : <span className="feedback-neutral">Contato aguardando configuração</span>}
        </article>
      ))}</div>
      <p className="feedback-privacy">Não solicitamos e-mail, telefone, endereço ou idade. O nome de usuário do Roblox é opcional apenas quando necessário para diagnosticar um problema.</p>
    </section>
  </Page>
}

function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const privacy = kind === 'privacy'
  return <Page title={privacy ? 'Privacidade' : 'Termos'} eyebrow="Informações institucionais"><section className="legal section"><h2>{privacy ? 'Uso de informações' : 'Aviso da experiência'}</h2>{privacy
    ? <p>Este site não solicita dados pessoais nem envia informações para serviços externos. Integrações futuras serão divulgadas antes de entrar em operação.</p>
    : <p>O Abismo é uma experiência independente e não possui vínculo oficial com a Roblox Corporation. Roblox é uma marca da respectiva empresa proprietária.</p>}</section></Page>
}

function App() {
  return (
    <BrowserRouter>
      <ScrollTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jogo" element={<GamePage />} />
        <Route path="/camadas" element={<LayersPage />} />
        <Route path="/guia" element={<ItemGuide />} />
        <Route path="/como-jogar" element={<HowToPlay />} />
        <Route path="/controles" element={<ControlsPage />} />
        <Route path="/novidades" element={<UpdatesPage />} />
        <Route path="/codigos" element={<CodesPage />} />
        <Route path="/desenvolvedores" element={<DevelopersPage />} />
        <Route path="/galeria" element={<GalleryPage />} />
        <Route path="/comunidade" element={<CommunityPage />} />
        <Route path="/privacidade" element={<LegalPage kind="privacy" />} />
        <Route path="/termos" element={<LegalPage kind="terms" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
