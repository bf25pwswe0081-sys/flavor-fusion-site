import { ArrowLeft } from 'lucide-react';
import Button from '../components/Button';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <span className="font-display text-6xl font-extrabold text-brand-orange">404</span>
      <h1 className="mt-4 font-display text-3xl font-bold text-charcoal">
        This page isn&apos;t on the menu
      </h1>
      <p className="mt-2 text-charcoal-muted">
        Let&apos;s get you back to fresh burgers, pizza, and warm desserts.
      </p>
      <div className="mt-8">
        <Button to="/">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Button>
      </div>
    </div>
  );
}
