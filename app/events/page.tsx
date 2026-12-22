import { CollectionsPageContent } from '@/components/collections/CollectionsPageContent';
import type { Metadata } from 'next';

// Static metadata (no searchParams) so this page is served from the CDN, not rendered per request
export const metadata: Metadata = {
  title: 'Events | Tseng Photography',
  description:
    "Dance shows, club nights, and galas I've photographed.",
};

export default function EventsPage() {
  return (
    <CollectionsPageContent
      title='Events'
      description="Dance shows, club nights, and galas I've photographed."
      filterType='event'
      addButtonText='Add New Event'
      countLabel='events'
      itemTypeName='event'
      showGroupsAndUnique={false}
    />
  );
}
