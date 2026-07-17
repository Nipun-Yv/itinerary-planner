import Link from 'next/link';
import { ArrowLeft, Building2, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="page-shell flex min-h-screen items-center justify-center px-6">
      <div className="surface max-w-lg space-y-8 p-8 text-center sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
          <Building2 className="h-8 w-8 text-gray-600" />
        </div>
        <div className="space-y-4">
          <p className="eyebrow">404 error</p>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-950">Hotel not found</h1>
          <p className="text-gray-600">
            Sorry, we couldn't find the hotel you're looking for. It might have been removed or the ID is incorrect.
          </p>
        </div>

        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row">
          <Link href="/hotels" className="primary-button flex items-center justify-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to hotels
          </Link>
          <Link href="/" className="secondary-button flex items-center justify-center gap-2">
            <Home className="w-4 h-4" />
            Go home
          </Link>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <p className="text-sm text-gray-500">
            Need help? <Link href="/contact" className="font-medium text-gray-900 underline">Contact our support team</Link>
          </p>
        </div>
      </div>
    </main>
  );
}