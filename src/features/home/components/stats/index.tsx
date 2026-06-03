'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}

type StatItemProps = {
  count: number;
  label: string;
  suffix?: string;
  started: boolean;
};

function StatItem({ count, label, suffix = '+', started }: StatItemProps) {
  const animated = useCountUp(count, 1800, started);
  return (
    <div className={styles.stat}>
      <span className={styles.stat__number}>
        {animated}{suffix}
      </span>
      <span className={styles.stat__label}>{label}</span>
    </div>
  );
}

export default function StatsSection() {
  const t = useTranslations('home.stats');
  const ref = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { count: Number(t('projects_count')), label: t('projects_label'), suffix: '+' },
    { count: Number(t('years_count')),    label: t('years_label'),    suffix: '+' },
    { count: Number(t('partners_count')), label: t('partners_label'), suffix: '+' },
    { count: Number(t('locations_count')),label: t('locations_label'),suffix: ''  },
  ];

  return (
    <section className={styles.stats} ref={ref}>
      <div className={styles.stats__container}>
        {stats.map((s, i) => (
          <StatItem key={i} {...s} started={started} />
        ))}
      </div>
    </section>
  );
}
