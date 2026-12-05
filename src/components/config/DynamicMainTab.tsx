import { useMemo, useState } from 'react'
import { Search, ChevronRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { CATEGORIES, INTEGRATIONS, getIntegrationById } from '@/lib/integrations'
import { useBadgeStore } from '@/store/badge-store'

export function DynamicMainTab() {
  const { integration, integrationParams, label, setField, setIntegrationParam } = useBadgeStore()
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const selected = getIntegrationById(integration)
  const filtered = useMemo(() => INTEGRATIONS.filter((item) => (category === 'All' || item.category === category) && `${item.name} ${item.description} ${item.category} ${item.id}`.toLowerCase().includes(search.trim().toLowerCase())), [category, search])
  return <>
    <section className="design-card"><h2 className="card-heading">1 · Choose what to show</h2>
      <div className="category-list" aria-label="Integration categories">{CATEGORIES.map((cat) => <button type="button" className="category-chip" aria-pressed={category === cat} key={cat} onClick={() => setCategory(cat)}>{cat}</button>)}</div>
      <div className="search-box"><Search size={20} aria-hidden="true"/><Input className="design-input" aria-label="Search integrations" placeholder={`Search ${INTEGRATIONS.length}+ integrations`} value={search} onChange={(e) => setSearch(e.target.value)}/></div>
      <div className="integration-list" aria-label="Available integrations">{filtered.length ? filtered.map((item) => <button key={item.id} className="integration-row" aria-pressed={integration === item.id} onClick={() => { if (integration !== item.id) { setField('integration', item.id); setField('integrationParams', {}) } }}><span><strong>{item.name}</strong>{' '}<span className="category-tag">{item.category}</span><small>{item.description}</small></span><ChevronRight size={18}/></button>) : <p className="empty-results">No integrations found. Try another search.</p>}</div>
    </section>
    {selected && <section className="design-card"><h2 className="card-heading">2 · Set up {selected.name}</h2><p className="section-help">Enter the details for {selected.category}. Optional fields can be left blank.</p><div className="field-grid">
      {selected.params.map((param) => <div key={param.key}><Label className="field-label" htmlFor={`param-${param.key}`}>{param.label} {param.required === false && <span>· optional</span>}</Label><Input className="design-input" id={`param-${param.key}`} value={integrationParams[param.key] || ''} placeholder={param.placeholder} onChange={(e) => setIntegrationParam(param.key, e.target.value)} /></div>)}
    </div><div className="dynamic-label"><Label className="field-label" htmlFor="dynamic-label">Label override <span>· optional</span></Label><Input className="design-input" id="dynamic-label" value={label} placeholder="auto" onChange={(e) => setField('label', e.target.value)} /></div></section>}
  </>
}
