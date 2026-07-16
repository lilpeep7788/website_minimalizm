import { navigation } from '../data/siteData'

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <a className="wordmark" href="#top">AURELIA HOMES</a>
        <p>Архитектура и строительство</p>
      </div>
      <nav aria-label="Навигация в подвале">
        {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>
    </footer>
  )
}
