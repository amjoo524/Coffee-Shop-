import Link from 'next/link';
import { ArrowLeft } from 'lucide-react'
import { CAFE_INFO } from '@/lib/mock-data';
import { AdminLoginForm } from '@/components/admin/AdminLoginform';

export default function AdminLoginPage() {
  return (
    <main className="min-h-screen bg-stone-100 text-stone-900">
      <div className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-4 py-10 space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-600">
            {CAFE_INFO.name}
          </span>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 transition hover:bg-stone-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="flex justify-center">
          <AdminLoginForm />
        </div>
      </div>
    </main>
  );
}