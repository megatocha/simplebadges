import { useState, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { Header } from '@/components/Header'
import { PreviewArea } from '@/components/PreviewArea'
import { ConfigArea } from '@/components/config/ConfigArea'
import { Footer } from '@/components/Footer'
import { ImportDialog } from '@/components/ImportDialog'
import { Toaster } from '@/components/ui/sonner'
import { useBadgeStore } from '@/store/badge-store'
import '@/redesign.css'

export default function App() {
  const theme = useBadgeStore((s) => s.theme)
  const [importOpen, setImportOpen] = useState(false)
  useEffect(() => { document.documentElement.classList.toggle('dark', theme === 'dark') }, [theme])

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Header onImportClick={() => setImportOpen(true)} />
        <div className="workspace">
          <ConfigArea />
          <PreviewArea />
        </div>
        <Footer />
        <ImportDialog open={importOpen} onOpenChange={setImportOpen} />
        <Toaster position="bottom-right" />
      </div>
    </MotionConfig>
  )
}
