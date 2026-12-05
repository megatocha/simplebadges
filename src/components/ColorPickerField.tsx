import { useId } from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { HexColorPicker } from 'react-colorful'

interface Props { label: string; value: string; onChange: (value: string) => void; optional?: boolean }
export function ColorPickerField({ label, value, onChange, optional }: Props) {
  const id = useId()
  const displayColor = value ? `#${value.replace('#', '')}` : '#555555'
  return <div><Label htmlFor={id} className="field-label">{label} {optional && <span>· optional</span>}</Label>
    <div className="flex gap-2.5"><Popover><PopoverTrigger asChild><button type="button" className="color-trigger" style={{backgroundColor: displayColor}} aria-label={`Pick ${label}`} /></PopoverTrigger>
      <PopoverContent className="w-64 p-3" align="start"><HexColorPicker color={displayColor} onChange={(c) => onChange(c.replace('#',''))}/></PopoverContent></Popover>
      <Input id={id} value={value} onChange={(e) => onChange(e.target.value.replace('#',''))} placeholder={optional ? 'auto' : 'hex color'} className="design-input font-mono" />
    </div></div>
}
