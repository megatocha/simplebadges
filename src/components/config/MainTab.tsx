import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { StyleControls } from '@/components/config/StyleControls'
import { useBadgeStore } from '@/store/badge-store'

export function MainTab() {
  const { label, message, setField } = useBadgeStore()
  return <>
    <section className="design-card"><h2 className="card-heading">Text</h2><div className="field-grid">
      <div><Label htmlFor="badge-label" className="field-label">Label <span>· left</span></Label><Input id="badge-label" className="design-input" value={label} onChange={(e) => setField('label', e.target.value)} placeholder="e.g. build" /></div>
      <div><Label htmlFor="badge-message" className="field-label">Message <span>· right</span></Label><Input id="badge-message" className="design-input" value={message} onChange={(e) => setField('message', e.target.value)} placeholder="e.g. passing" /></div>
    </div></section>
    <StyleControls />
  </>
}
