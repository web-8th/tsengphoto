import { CollectionsPageContent } from '@/components/collections/CollectionsPageContent';
import type { Metadata } from 'next';

// Static metadata (no searchParams) so this page is served from the CDN, not rendered per request
export const metadata: Metadata = {
  title: 'Series | Tseng Photography',
  description: 'Street, portrait, cityscape, and landscape photos.',
};

export default function SeriesPage() {
  return (
    <CollectionsPageContent
      title='Series'
      description='Street, portrait, cityscape, and landscape photos.'
      filterType='series'
      addButtonText='Add New Series'
      countLabel='series'
      itemTypeName='series'
      showGroupsAndUnique={false}
    />
  );
}
