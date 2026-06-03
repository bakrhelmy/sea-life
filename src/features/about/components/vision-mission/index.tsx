import { useTranslations } from 'next-intl';
import styles from './style.module.scss';

export default function VisionMissionSection() {
  const t = useTranslations('about.vision_mission');
  const missionItems = t.raw('mission_items') as Array<{ number: string; title: string; desc: string }>;

  return (
    <section className={styles.vm}>
      <div className={styles.vm__container}>

        {/* Vision */}
        <div className={styles.vision}>
          <span className={styles.vm__label}>{t('vision_label')}</span>
          <h2 className={styles.vm__title}>{t('vision_title')}</h2>
          <p className={styles.vm__text}>{t('vision_text')}</p>
        </div>

        {/* Divider */}
        <div className={styles.vm__divider} aria-hidden="true" />

        {/* Mission */}
        <div className={styles.mission}>
          <span className={styles.vm__label}>{t('mission_label')}</span>
          <h2 className={styles.vm__title}>{t('mission_title')}</h2>
          <p className={styles.vm__text}>{t('mission_text')}</p>

          <div className={styles.mission__items}>
            {missionItems.map((item, i) => (
              <div key={i} className={styles.mission__item}>
                <span className={styles.mission__number}>{item.number}</span>
                <div className={styles.mission__body}>
                  <h4 className={styles.mission__item_title}>{item.title}</h4>
                  <p className={styles.mission__item_desc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
