import { Header } from '../layout/Header';
import { AccessRequestPanel } from './AccessRequestPanel';

export function ApplyPage() {
  return (
    <div className="page-noise min-h-screen overflow-x-hidden bg-ink-950 text-mist-100 selection:bg-lime/80 selection:text-ink-950">
      <Header />
      <main className="pt-16">
        <AccessRequestPanel />
      </main>
    </div>
  );
}
