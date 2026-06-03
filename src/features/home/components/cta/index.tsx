import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import styles from './style.module.scss';

type Props = { locale: string };

export default function CtaSection({ locale }: Props) {
  const t = useTranslations('home.cta_section');

  return (
    <section className={styles.cta}>
      <div className={styles.cta__bg}>
        <Image
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1600&q=75"
          alt="CTA background"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
      </div>
      <div className={styles.cta__overlay} />

      <div className={styles.cta__container}>
        <h2 className={styles.cta__title}>{t('title')}</h2>
        <p className={styles.cta__subtitle}>{t('subtitle')}</p>
        <Link href={`/${locale}/contact`} className={styles.cta__btn}>
          {t('cta')}
        </Link>
      </div>
    </section>
  );
}
