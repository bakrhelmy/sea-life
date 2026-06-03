import { useTranslations } from 'next-intl';
import Image from 'next/image';
import styles from './style.module.scss';

export default function DefinitionSection() {
  const t = useTranslations('about.definition');
  const scopeItems = t.raw('scope_items') as string[];

  return (
    <section className={styles.definition}>
      <div className={styles.definition__container}>

        <div className={styles.definition__content}>
          <span className={styles.definition__label}>{t('label')}</span>
          <h2 className={styles.definition__title}>{t('title')}</h2>
          <p className={styles.definition__text}>{t('text')}</p>

          <div className={styles.definition__scope}>
            <p className={styles.definition__scope_title}>{t('scope_title')}</p>
            <div className={styles.definition__scope_grid}>
              {scopeItems.map((item, i) => (
                <span key={i} className={styles.definition__scope_item}>
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.definition__tagline}>
            <span>❝</span>
            {t('tagline')}
            <span>❞</span>
          </div>
        </div>

        <div className={styles.definition__visual}>
          <div className={styles.definition__img_wrap}>
            <Image
              src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80"
              alt="Sea Life Team"
              fill
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
            />
          </div>
          <div className={styles.definition__badge}>
            <strong>2021</strong>
            <small>تأسست المؤسسة</small>
          </div>
        </div>

      </div>
    </section>
  );
}
