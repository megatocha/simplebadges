import { useMemo, useState } from 'react'
import { Check, Copy, ImageOff } from 'lucide-react'
import { ToggleGroup } from 'radix-ui'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { useBadgeStore, type ExportFormat } from '@/store/badge-store'
import { buildBadgeUrl } from '@/lib/build-url'
import { formatAsHtml, formatAsMarkdown } from '@/lib/format-export'
import { getIntegrationById } from '@/lib/integrations'
import { useDebounce } from '@/hooks/use-debounce'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

function BadgeImage({ url }: { url: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div className="preview-error" role="status"><ImageOff size={20}/><span>Couldn’t load the badge preview. Check the settings or try again.</span></div> : <motion.img src={url} alt="Badge preview" className="badge-image" initial={{opacity:0}} animate={{opacity:1}} onError={() => setFailed(true)} />
}
export function PreviewArea() {
  const state = useBadgeStore()
  const debouncedState = useDebounce(state, 400)
  const [surface, setSurface] = useState('dark')
  const [copied, setCopied] = useState(false)
  const definition = state.badgeMode === 'dynamic' ? getIntegrationById(state.integration) : undefined
  const ready = state.badgeMode === 'static' || !!definition && definition.params.filter((p) => p.required !== false).every((p) => state.integrationParams[p.key]?.trim())
  const badgeUrl = useMemo(() => buildBadgeUrl(state), [state])
  const previewUrl = useMemo(() => buildBadgeUrl(debouncedState), [debouncedState])
  const label = definition ? `${definition.category} ${definition.name}` : state.label
  const message = state.badgeMode === 'dynamic' ? '' : state.message
  const exportText = state.exportFormat === 'markdown' ? formatAsMarkdown(badgeUrl, label, message) : state.exportFormat === 'html' ? formatAsHtml(badgeUrl, label, message) : badgeUrl
  const copy = async () => {
    try { await navigator.clipboard.writeText(exportText); setCopied(true); toast.success('Copied to clipboard'); window.setTimeout(() => setCopied(false), 1800) }
    catch { toast.error('Could not copy. Select the code and copy it manually.') }
  }
  return <aside className="preview-column" aria-label="Preview and export">
    <section className="design-card preview-panel"><div className="preview-heading"><h2 className="card-heading">Preview</h2><ToggleGroup.Root type="single" value={surface} onValueChange={(v) => {if (v) setSurface(v)}} className="surface-switch" aria-label="Preview background"><ToggleGroup.Item value="dark">Dark</ToggleGroup.Item><ToggleGroup.Item value="light">Light</ToggleGroup.Item></ToggleGroup.Root></div>
      <div className={`preview-stage ${surface}`}>
        {ready ? <BadgeImage key={previewUrl} url={previewUrl} /> : <p className="preview-placeholder">{definition ? 'Fill in the required fields to preview your badge.' : 'Choose an integration to preview your badge.'}</p>}
      </div><p className="zoom-hint">Shown at up to 3× zoom</p>
    </section>
    <section className="design-card export-panel"><h2 className="card-heading">Get your badge</h2>
      <Tabs value={state.exportFormat} onValueChange={(v) => state.setField('exportFormat', v as ExportFormat)}><TabsList className="export-tabs"><TabsTrigger value="url">URL</TabsTrigger><TabsTrigger value="markdown">Markdown</TabsTrigger><TabsTrigger value="html">HTML</TabsTrigger></TabsList></Tabs>
      <label className="sr-only" htmlFor="export-code">Badge code</label><textarea id="export-code" className="export-code" value={ready ? exportText : ''} placeholder="Complete the badge settings to get your code" readOnly rows={3} />
      <button className="copy-button" onClick={copy} disabled={!ready}>{copied ? <Check size={19}/> : <Copy size={19}/>} {copied ? 'Copied!' : `Copy ${state.exportFormat === 'url' ? 'URL' : state.exportFormat === 'html' ? 'HTML' : 'Markdown'}`}</button>
    </section>
  </aside>
}
