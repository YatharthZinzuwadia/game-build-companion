import type { Metadata } from 'next';
import { VendorSearch } from '@/components/vendor-search';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'PoE2 vendor search: regex to copy and paste',
  description: 'Copy a search text for Path of Exile 2 vendors and stash tabs that lights up movement speed, life, resistances, sockets and good weapons.',
  alternates: { canonical: ROUTES.vendorSearch },
};

export default function VendorSearchPage() {
  return (
    <main className="wrap">
      <header className="intro">
        <h1>Vendor search</h1>
        <p className="muted">Copy a text, open a vendor or your stash, and paste it into the search box there. Matching items light up.</p>
      </header>
      <VendorSearch />
    </main>
  );
}
