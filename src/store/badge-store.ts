import { create } from 'zustand'

export type BadgeStyle = 'flat' | 'flat-square' | 'plastic' | 'for-the-badge' | 'social'
export type LogoSource = 'library' | 'custom'
export type ExportFormat = 'url' | 'markdown' | 'html'
export type Theme = 'dark' | 'light'
export type BadgeMode = 'static' | 'dynamic'

export interface BadgeState {
    // Mode
    badgeMode: BadgeMode

    // Main tab (static)
    label: string
    message: string
    style: BadgeStyle
    color: string
    labelColor: string

    // Dynamic integration
    integration: string
    integrationParams: Record<string, string>

    // Logo tab
    logoSource: LogoSource
    logoSlug: string
    logoBase64: string
    logoColor: string
    logoWidth: number

    // Extra tab
    linkUrl: string
    cacheSeconds: string

    // UI state
    exportFormat: ExportFormat
    theme: Theme
}

type ModeDraft = Pick<BadgeState, 'label' | 'message' | 'color' | 'integration' | 'integrationParams'>

interface BadgeActions {
    modeDrafts: Record<BadgeMode, ModeDraft>
    setField: <K extends keyof BadgeState>(key: K, value: BadgeState[K]) => void
    setIntegrationParam: (key: string, value: string) => void
    importBadge: (fields: Partial<BadgeState>) => void
    resetBadge: () => void
    toggleTheme: () => void
}

const staticDefaults = {
    label: 'build',
    message: 'passing',
    color: '4c1',
}

const dynamicDefaults = {
    label: '',
    message: '',
    color: '',
}

const defaultBadgeState: BadgeState = {
    badgeMode: 'static',
    ...staticDefaults,
    style: 'flat',
    labelColor: '',
    integration: '',
    integrationParams: {},
    logoSource: 'library',
    logoSlug: '',
    logoBase64: '',
    logoColor: '',
    logoWidth: 0,
    linkUrl: '',
    cacheSeconds: '',
    exportFormat: 'url',
    theme: 'dark',
}

const initialDrafts = (): Record<BadgeMode, ModeDraft> => ({
    static: { ...staticDefaults, integration: '', integrationParams: {} },
    dynamic: { ...dynamicDefaults, integration: '', integrationParams: {} },
})

export const useBadgeStore = create<BadgeState & BadgeActions>()((set) => ({
    ...defaultBadgeState,
    modeDrafts: initialDrafts(),

    setField: (key, value) =>
        set((state) => {
            if (key === 'badgeMode') {
                const nextMode = value as BadgeMode
                if (nextMode === state.badgeMode) return state
                const current: ModeDraft = {
                    label: state.label, message: state.message, color: state.color,
                    integration: state.integration, integrationParams: state.integrationParams,
                }
                return {
                    badgeMode: nextMode,
                    ...state.modeDrafts[nextMode],
                    modeDrafts: { ...state.modeDrafts, [state.badgeMode]: current },
                }
            }
            return { [key]: value }
        }),

    setIntegrationParam: (key, value) =>
        set((state) => ({
            integrationParams: { ...state.integrationParams, [key]: value },
        })),

    importBadge: (fields) =>
        set((state) => {
            const modeDefaults = fields.badgeMode === 'dynamic' ? dynamicDefaults : staticDefaults
            return {
                ...defaultBadgeState,
                ...modeDefaults,
                ...fields,
                modeDrafts: initialDrafts(),
                theme: state.theme,
                exportFormat: state.exportFormat,
            }
        }),

    resetBadge: () =>
        set((state) => {
            const modeDefaults = state.badgeMode === 'dynamic' ? dynamicDefaults : staticDefaults
            return {
                ...defaultBadgeState,
                ...modeDefaults,
                modeDrafts: { ...state.modeDrafts, [state.badgeMode]: initialDrafts()[state.badgeMode] },
                badgeMode: state.badgeMode,
                theme: state.theme,
                exportFormat: state.exportFormat,
            }
        }),

    toggleTheme: () =>
        set((state) => {
            const newTheme = state.theme === 'dark' ? 'light' : 'dark'
            if (newTheme === 'dark') {
                document.documentElement.classList.add('dark')
            } else {
                document.documentElement.classList.remove('dark')
            }
            return { theme: newTheme }
        }),
}))
