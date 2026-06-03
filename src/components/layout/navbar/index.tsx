'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import styles from './style.module.scss';

type Props = {
  locale: string;
};

export default function Navbar({ locale }: Props) {
  const t = useTranslations('nav');
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isAr = locale === 'ar';

  const links = [
    { href: '/',         label: t('home') },
    { href: '/about',    label: t('about') },
    { href: '/team',     label: t('team') },
    { href: '/services', label: t('services') },
    { href: '/projects', label: t('projects') },
    { href: '/contact',  label: t('contact') },
  ];

  const switchLocale = () => {
    const newLocale = isAr ? 'en' : 'ar';
    const pathWithoutLocale = pathname.replace(`/${locale}`, '') || '/';
    router.push(`/${newLocale}${pathWithoutLocale}`);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navbar__container}>

        <Link href={`/${locale}`} className={styles.navbar__logo}>
          <Image
            src="/images/logo.png"
            alt="Sea Life Logo"
            width={150}
            height={150}
            priority
          />
        </Link>

        <ul className={styles.navbar__links}>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={`/${locale}${link.href}`}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.navbar__actions}>
          <button onClick={switchLocale} className={styles.navbar__lang}>
            {isAr ? 'EN' : 'AR'}
          </button>

          <button
            className={styles.navbar__hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>

      </div>

      {menuOpen && (
        <ul className={styles.navbar__mobile}>
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={`/${locale}${link.href}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}