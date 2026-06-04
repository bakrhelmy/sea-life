import {
  ContactPageHero,
  ContactSection,
} from '@/features/contact';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;

  return (
    <>
      <ContactPageHero locale={locale} />
      <ContactSection />
    </>
  );
}
