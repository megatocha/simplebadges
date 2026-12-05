import { lazy, Suspense } from 'react'
import { Accordion, RadioGroup } from 'radix-ui'
import { ChevronDown, RotateCcw } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { MainTab } from '@/components/config/MainTab'
import { DynamicMainTab } from '@/components/config/DynamicMainTab'
import { StyleControls } from '@/components/config/StyleControls'
import { ExtraTab } from '@/components/config/ExtraTab'
import { useBadgeStore, type BadgeMode } from '@/store/badge-store'
const LogoTab = lazy(() => import('@/components/config/LogoTab').then((m) => ({ default: m.LogoTab })))

const templates = [
  { label: 'Build passing', left: 'build', right: 'passing', color: '4c1' },
  { label: 'License MIT', left: 'license', right: 'MIT', color: '007ec6' },
  { label: 'Version 1.0', left: 'version', right: '1.0', color: '007ec6' },
  { label: 'Blank', left: '', right: '', color: '4c1' },
]
export function ConfigArea() {
  const { badgeMode, setField, resetBadge, logoSlug, logoBase64, logoSource, label, message, color } = useBadgeStore()
  const applyTemplate = (template: typeof templates[number]) => {
    if (badgeMode !== 'static') setField('badgeMode', 'static')
    setField('label', template.left); setField('message', template.right); setField('color', template.color)
  }
  return <main className="editor-column">
    <div className="editor-intro"><div className="intro-row"><div><h1>Make a badge</h1><p>{badgeMode === 'static' ? 'Start from a template, tweak it, copy the link into your README.' : 'Choose a service to show data that updates automatically.'}</p></div><button className="reset-button" type="button" onClick={resetBadge} aria-label="Reset badge settings" title="Reset badge settings"><RotateCcw size={18}/></button></div>
      {badgeMode === 'static' && <div className="template-list" aria-label="Badge templates">{templates.slice(0,3).map((t) => <button key={t.label} className="template-chip" type="button" aria-pressed={label === t.left && message === t.right && color === t.color} onClick={() => applyTemplate(t)}>{t.label}</button>)}<button className="template-chip" type="button" onClick={() => { setField('badgeMode', 'dynamic'); setField('integration', 'github-downloads-total'); setField('integrationParams', {}) }}>Downloads</button><button className="template-chip" type="button" aria-pressed={label === templates[3].left && message === templates[3].right && color === templates[3].color} onClick={() => applyTemplate(templates[3])}>Blank</button></div>}
    </div>
    <RadioGroup.Root className="mode-grid" aria-label="Badge type" value={badgeMode} onValueChange={(v: BadgeMode) => setField('badgeMode', v)}>
      <RadioGroup.Item className="mode-card" value="static"><strong>Fixed text</strong><small>You type both sides</small></RadioGroup.Item>
      <RadioGroup.Item className="mode-card" value="dynamic"><strong>Live data</strong><small>From GitHub, npm, PyPI…</small></RadioGroup.Item>
    </RadioGroup.Root>
    <AnimatePresence mode="wait" initial={false}><motion.div key={badgeMode} className="editor-sections" initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-4}} transition={{duration:.18}}>{badgeMode === 'static' ? <MainTab /> : <DynamicMainTab />}</motion.div></AnimatePresence>
    <Accordion.Root type="multiple" className="accordion-stack">
      {badgeMode === 'dynamic' && <Accordion.Item className="accordion-card" value="style"><Accordion.Header><Accordion.Trigger className="accordion-trigger"><span><strong>Style and colors</strong> <span>· customize your badge</span></span><ChevronDown size={20}/></Accordion.Trigger></Accordion.Header><Accordion.Content className="accordion-content"><div className="accordion-inner nested-style"><StyleControls /></div></Accordion.Content></Accordion.Item>}
      <Accordion.Item className="accordion-card" value="logo"><Accordion.Header><Accordion.Trigger className="accordion-trigger"><span><strong>Logo</strong> <span>· {logoSource === 'library' ? logoSlug || 'none' : logoBase64 ? 'custom' : 'none'}</span></span><ChevronDown size={20}/></Accordion.Trigger></Accordion.Header><Accordion.Content className="accordion-content"><div className="accordion-inner"><Suspense fallback={<p className="section-help">Loading icons…</p>}><LogoTab /></Suspense></div></Accordion.Content></Accordion.Item>
      <Accordion.Item className="accordion-card" value="more"><Accordion.Header><Accordion.Trigger className="accordion-trigger"><span><strong>More options</strong> <span>· link, cache</span></span><ChevronDown size={20}/></Accordion.Trigger></Accordion.Header><Accordion.Content className="accordion-content"><div className="accordion-inner"><ExtraTab /></div></Accordion.Content></Accordion.Item>
    </Accordion.Root>
  </main>
}
