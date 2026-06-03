import { useTranslations } from 'next-intl';
import Link from 'next/link';
import styles from './style.module.scss';

type Props = { locale: string };

export default function AboutCta({ locale }: Props) {
  const t = useTranslations('about.cta');

  return (
    <section className={styles.cta}>
      <div className={styles.cta__container}>
        <h2 className={styles.cta__title}>{t('title')}</h2>
        <p className={styles.cta__subtitle}>{t('subtitle')}</p>
        <div className={styles.cta__actions}>
          <Link href={`/${locale}/services`} className={styles.cta__btn_primary}>
            {t('btn_services')}
          </Link>
          <Link href={`/${locale}/contact`} className={styles.cta__btn_secondary}>
            {t('btn_contact')}
          </Link>
        </div>
      </div>
    </section>
  );
}
