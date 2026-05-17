import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Dumbbell, Heart, Star, Mail, Link2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { LanguageSwitcher } from '@/components/ui/language-switcher'

export function Footer() {
  const { t } = useTranslation()

  const footerLinks = {
    [t('footer.product')]: [
      t('footer.links.features'),
      t('footer.links.pricing'),
      t('footer.links.integrations'),
      t('footer.links.changelog'),
    ],
    [t('footer.company')]: [
      t('footer.links.about'),
      t('footer.links.careers'),
      t('footer.links.blog'),
      t('footer.links.press'),
    ],
    [t('footer.support')]: [
      t('footer.links.helpCenter'),
      t('footer.links.contact'),
      t('footer.links.privacy'),
      t('footer.links.terms'),
    ],
  }

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          <section className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white">
                <Dumbbell className="h-5 w-5" />
              </span>
              {t('common.appName')}
            </Link>
            <p className="mt-4 max-w-sm text-sm text-[var(--muted-foreground)]">{t('footer.tagline')}</p>
            <form className="mt-6 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <Input type="email" placeholder={t('common.newsletterPlaceholder')} aria-label={t('common.newsletterPlaceholder')} />
              <Button type="submit" variant="gradient">
                {t('common.subscribe')}
              </Button>
            </form>
            <div className="mt-4">
              <LanguageSwitcher />
            </div>
          </section>
          {Object.entries(footerLinks).map(([title, links]) => (
            <section key={title}>
              <h4 className="font-semibold">{title}</h4>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 sm:flex-row">
          <p className="text-sm text-[var(--muted-foreground)]">
            &copy; {new Date().getFullYear()} {t('common.appName')}. {t('footer.copyright')}
          </p>
          <div className="flex gap-4">
            {[Heart, Star, Mail, Link2].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                aria-label={t('common.socialLink')}
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
