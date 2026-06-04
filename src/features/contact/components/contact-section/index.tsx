'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import styles from './style.module.scss';

const PHONES = ['01090951434', '01066722597', '01050906678'];
const EMAIL  = 'sealife952@gmail.com';

export default function ContactSection() {
  const t = useTranslations('contact.contact');

  const [form, setForm] = useState({
    name: '', email: '', phone: '', subject: '', message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UI only — backend integration later
  };

  return (
    <section className={styles.contact}>
      <div className={styles.contact__container}>

        {/* ---- Info side ---- */}
        <div className={styles.info}>
          <h2 className={styles.info__title}>{t('info_title')}</h2>
          <p className={styles.info__subtitle}>{t('info_subtitle')}</p>

          {/* Phones */}
          <div className={styles.info__block}>
            <span className={styles.info__block_title}>{t('phones_title')}</span>
            <ul className={styles.info__list}>
              {PHONES.map(phone => (
                <li key={phone} className={styles.info__item}>
                  <span className={styles.info__icon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.03 4.18 2 2 0 012 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                    </svg>
                  </span>
                  <a href={`tel:${phone}`} className={styles.info__link}>{phone}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Email */}
          <div className={styles.info__block}>
            <span className={styles.info__block_title}>{t('email_title')}</span>
            <div className={styles.info__item}>
              <span className={styles.info__icon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </span>
              <a href={`mailto:${EMAIL}`} className={styles.info__link}>{EMAIL}</a>
            </div>
          </div>

          {/* Address */}
          <div className={styles.info__block}>
            <span className={styles.info__block_title}>{t('address_title')}</span>
            <div className={styles.info__item}>
              <span className={styles.info__icon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </span>
              <span className={styles.info__text}>{t('address')}</span>
            </div>
          </div>

          {/* Social */}
          <div className={styles.info__block}>
            <span className={styles.info__block_title}>{t('social_title')}</span>
            <div className={styles.info__socials}>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.info__social}
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                </svg>
              </a>
              <a
                href="https://wa.me/201090951434"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.info__social}
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* ---- Form side ---- */}
        <div className={styles.form_wrap}>
          <h2 className={styles.form__title}>{t('form_title')}</h2>
          <p className={styles.form__subtitle}>{t('form_subtitle')}</p>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.form__row}>
              <div className={styles.form__field}>
                <label className={styles.form__label}>{t('field_name')}</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t('field_name_placeholder')}
                  className={styles.form__input}
                />
              </div>
              <div className={styles.form__field}>
                <label className={styles.form__label}>{t('field_email')}</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={t('field_email_placeholder')}
                  className={styles.form__input}
                />
              </div>
            </div>

            <div className={styles.form__row}>
              <div className={styles.form__field}>
                <label className={styles.form__label}>{t('field_phone')}</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder={t('field_phone_placeholder')}
                  className={styles.form__input}
                />
              </div>
              <div className={styles.form__field}>
                <label className={styles.form__label}>{t('field_subject')}</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder={t('field_subject_placeholder')}
                  className={styles.form__input}
                />
              </div>
            </div>

            <div className={styles.form__field}>
              <label className={styles.form__label}>{t('field_message')}</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder={t('field_message_placeholder')}
                className={styles.form__textarea}
                rows={5}
              />
            </div>

            <button type="submit" className={styles.form__submit}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
              {t('btn_submit')}
            </button>
          </form>
        </div>

      </div>

      {/* ---- Map ---- */}
      <div className={styles.map_wrap}>
        <div className={styles.map__header}>
          <h3 className={styles.map__title}>{t('map_title')}</h3>
        </div>
        <div className={styles.map__embed}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3451.234!2d31.1794!3d30.4618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDI3JzQyLjUiTiAzMcKwMTAnNDUuOCJF!5e0!3m2!1sar!2seg!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Sea Life Location"
          />
        </div>
      </div>

    </section>
  );
}
