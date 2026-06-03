import {
  HeroSection,
  StatsSection,
  WhyUsSection,
  ServicesPreview,
  EmergencySection,
  ProjectsPreview,
  PartnersSection,
  CtaSection,
} from '@/features/home';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;

  return (
    <>
      <HeroSection    locale={locale} />
      <WhyUsSection />
      <StatsSection />
      <ServicesPreview   locale={locale} />
      <EmergencySection  locale={locale} />
      <ProjectsPreview   locale={locale} />
      <PartnersSection />
      <CtaSection     locale={locale} />
    </>
  );
}
