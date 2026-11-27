import Link from 'next/link';
import { MenuBrowser } from '@/components/menu/MenuBrowser';
import { CAFE_INFO, MOCK_CATEGORIES, MOCK_MENU_ITEMS } from '@/lib/mock-data';

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-stone-100 text-stone-900">
      <div className="mx-auto max-w-xl px-4 py-8 space-y-6">
        <header className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
              {CAFE_INFO.name}
            </p>
            <h1 className="mt-0.5 text-2xl font-bold text-stone-900">Menu</h1>
          </div>

          <Link
            href="/"
            className="rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50"
          >
            Back to Home
          </Link>
        </header>

        <MenuBrowser categories={MOCK_CATEGORIES} items={MOCK_MENU_ITEMS} />
      </div>
    </main>
  );
}