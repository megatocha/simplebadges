import { Github, Import, Moon, Sun } from 'lucide-react'
import { useBadgeStore } from '@/store/badge-store'

export function Header({ onImportClick }: { onImportClick: () => void }) {
  const theme = useBadgeStore((s) => s.theme)
  const toggleTheme = useBadgeStore((s) => s.toggleTheme)
  return (
    <header className="app-header">
      <div className="brand"><img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" /><div><div className="brand-name">Simple Badges</div><div className="brand-subtitle">Shields.io badge maker</div></div></div>
      <div className="header-actions">
        <button className="header-button import-button" onClick={onImportClick} aria-label="Import badge"><Import size={18}/><span>Import badge</span></button>
        <a className="header-button icon-button" href="https://github.com/megatocha/simplebadges" target="_blank" rel="noopener noreferrer" aria-label="View on GitHub"><Github size={20}/></a>
        <button className="header-button icon-button" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>{theme === 'dark' ? <Sun size={20}/> : <Moon size={20}/>}</button>
      </div>
    </header>
  )
}
