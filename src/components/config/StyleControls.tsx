import { RadioGroup } from 'radix-ui'
import { useBadgeStore, type BadgeStyle } from '@/store/badge-store'
import { ColorPickerField } from '@/components/ColorPickerField'

const styles: {value: BadgeStyle; label: string}[] = [
  { value: 'flat', label: 'Flat' }, { value: 'flat-square', label: 'Flat square' },
  { value: 'plastic', label: 'Plastic' }, { value: 'for-the-badge', label: 'For the badge' },
  { value: 'social', label: 'Social' },
]
const colors = [ ['Green','44cc11'], ['Blue','007ec6'], ['Orange','fe7d37'], ['Red','e05d44'], ['Purple','8a63d2'], ['Yellow','dfb317'], ['Gray','555555'] ]

export function StyleControls() {
  const { style, color, labelColor, setField, badgeMode } = useBadgeStore()
  return <>
    <section className="design-card"><h2 className="card-heading">Style</h2>
      <RadioGroup.Root className="style-grid" value={style} onValueChange={(v: BadgeStyle) => setField('style', v)} aria-label="Badge style">
        {styles.map((item) => <RadioGroup.Item key={item.value} value={item.value} className="style-tile">
          <span className={`mini-badge mini-${item.value}`} aria-hidden="true"><span>build</span><span>passing</span></span><span>{item.label}</span>
        </RadioGroup.Item>)}
      </RadioGroup.Root>
    </section>
    <section className="design-card"><h2 className="card-heading">Colors</h2>
      <div className="color-grid">
        <div><ColorPickerField label="Message color" value={color} onChange={(v) => setField('color', v)} optional={badgeMode === 'dynamic'}/>
          <div className="swatches" aria-label="Message color presets">{colors.map(([name, value]) => <button key={value} type="button" className="swatch" aria-label={name} title={name} aria-pressed={color.toLowerCase() === value} onClick={() => setField('color',value)} style={{backgroundColor:`#${value}`}} />)}</div>
        </div>
        <ColorPickerField label="Label color" value={labelColor} onChange={(v) => setField('labelColor', v)} optional />
      </div>
    </section>
  </>
}
