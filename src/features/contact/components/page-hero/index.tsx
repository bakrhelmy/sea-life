import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import styles from './style.module.scss';

type Props = { locale: string };

export default function ContactPageHero({ locale }: Props) {
  const t = useTranslations('contact.page_hero');

  return (
    <section className={styles.hero}>
      <div className={styles.hero__bg}>
        <Image
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=75"
          alt="Contact hero"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
      </div>
      <div className={styles.hero__overlay} />
      <div className={styles.hero__content}>
        <h1 className={styles.hero__title}>{t('title')}</h1>
        <nav className={styles.hero__breadcrumb} aria-label="breadcrumb">
          <Link href={`/${locale}`}>{t('breadcrumb_home')}</Link>
          <span>/</span>
          <span>{t('breadcrumb_current')}</span>
        </nav>
      </div>
    </section>
  );
}
