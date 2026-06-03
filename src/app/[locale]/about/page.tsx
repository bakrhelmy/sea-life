import {
  AboutPageHero,
  DefinitionSection,
  ObjectivesSection,
  VisionMissionSection,
  CertificationsSection,
  AboutCta,
} from '@/features/about';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;

  return (
    <>
      <AboutPageHero locale={locale} />
      <DefinitionSection />
      <ObjectivesSection />
      <VisionMissionSection />
      <CertificationsSection />
      <AboutCta locale={locale} />
    </>
  );
}
