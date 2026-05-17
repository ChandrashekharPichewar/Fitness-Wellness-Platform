import { useTranslation } from 'react-i18next'
import { Languages } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { SupportedLanguage } from '@/i18n'

export function LanguageSwitcher({ className }: { className?: string }) {
  const { i18n, t } = useTranslation()

  const toggle = () => {
    const next: SupportedLanguage = i18n.language === 'en' ? 'te' : 'en'
    void i18n.changeLanguage(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        'inline-flex h-10 items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 text-sm font-medium transition-colors hover:bg-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
        className,
      )}
      aria-label={t('common.language')}
      title={t('common.language')}
    >
      <Languages className="h-4 w-4 shrink-0" />
      <span className="hidden sm:inline">{i18n.language === 'te' ? 'EN' : 'తె'}</span>
    </button>
  )
}
