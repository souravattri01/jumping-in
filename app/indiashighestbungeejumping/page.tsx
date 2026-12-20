import ExperiencePage from '../experiences/[slug]/page';

export default function IndiaHighestBungeeJumpPage() {
  return ExperiencePage({ params: Promise.resolve({ slug: '230-metre-bungee-jump' }) });
}
