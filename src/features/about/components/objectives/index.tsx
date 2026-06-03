import { useTranslations } from 'next-intl';
import styles from './style.module.scss';

const ICONS: Record<string, React.ReactNode> = {
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  wave: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-4 6-4 6 4 6 4 3-4 6-4" />
      <path d="M2 18s3-4 6-4 6 4 6 4 3-4 6-4" />
      <path d="M2 6s3-4 6-4 6 4 6 4 3-4 6-4" />
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
    </svg>
  ),
};

export default function ObjectivesSection() {
  const t = useTranslations('about.objectives');
  const items = t.raw('items') as Array<{ icon: string; title: string; desc: string }>;

  return (
    <section className={styles.objectives}>
      <div className={styles.objectives__container}>
        <div className={styles.objectives__header}>
          <span className={styles.objectives__label}>{t('label')}</span>
          <h2 className={styles.objectives__title}>{t('title')}</h2>
          <p className={styles.objectives__text}>{t('text')}</p>
        </div>

        <div className={styles.objectives__grid}>
          {items.map((item, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.card__icon}>{ICONS[item.icon]}</div>
              <h3 className={styles.card__title}>{item.title}</h3>
              <p className={styles.card__desc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
