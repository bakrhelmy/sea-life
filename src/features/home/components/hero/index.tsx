import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import styles from './style.module.scss';

type Props = {
  locale: string;
};

export default function HeroSection({ locale }: Props) {
  const t = useTranslations('home.hero');

  return (
    <section className={styles.hero}>
      <div className={styles.hero__bg}>
        <Image
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80"
          alt="Sea Life Hero Background"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
      </div>
      <div className={styles.hero__overlay} />

      <div className={styles.hero__content}>
        <div className={styles.hero__logo}>
          <Image
            src="/images/logo.png"
            alt="Sea Life Logo"
            width={120}
            height={120}
            priority
          />
        </div>

        <h1 className={styles.hero__title}>{t('title')}</h1>
        <p className={styles.hero__subtitle}>{t('subtitle')}</p>
        <p className={styles.hero__tagline}>{t('tagline')}</p>

        <div className={styles.hero__actions}>
          <Link href={`/${locale}/services`} className={styles.hero__btn_primary}>
            {t('cta_primary')}
          </Link>
          <Link href={`/${locale}/contact`} className={styles.hero__btn_secondary}>
            {t('cta_secondary')}
          </Link>
        </div>
      </div>

      <div className={styles.hero__scroll}>
        <span />
      </div>
    </section>
  );
}
