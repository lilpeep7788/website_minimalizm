import { Menu } from 'lucide-react'
import { navigation } from '../data/siteData'

type HeaderProps = {
  onMenuOpen: () => void
}

export function Header({ onMenuOpen }: HeaderProps) {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="AURELIA HOMES — на главную">
        AURELIA HOMES
      </a>
      <nav className="header-nav" aria-label="Основная навигация">
        {navigation.slice(0, 3).map((item) => (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}
      </nav>
      <button className="menu-button" type="button" aria-label="Открыть меню" onClick={onMenuOpen}>
        <Menu aria-hidden="true" size={22} strokeWidth={1.25} />
      </button>
    </header>
  )
}
