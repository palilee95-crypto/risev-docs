import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PlaybookView } from '@/components/playbook-view';
import { PLAYBOOKS, getPlaybook } from '@/lib/playbooks';

export function generateStaticParams() {
  return ['en', 'ms'].flatMap((lang) =>
    PLAYBOOKS.map((playbook) => ({ lang, slug: playbook.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = lang === 'ms' ? 'ms' : 'en';
  const playbook = getPlaybook(slug);
  if (!playbook) return {};
  return {
    title: `${playbook.title[locale]} — ${locale === 'ms' ? 'Pusat Bantuan Risev' : 'Risev Help Centre'}`,
    description: playbook.summary[locale],
  };
}

export default async function PlaybookPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const locale = lang === 'ms' ? 'ms' : 'en';
  const playbook = getPlaybook(slug);
  if (!playbook) notFound();
  return <PlaybookView playbook={playbook} locale={locale} />;
}
