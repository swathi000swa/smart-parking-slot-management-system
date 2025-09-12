import DashboardClient from '@/components/dashboard/dashboard-client';
import { placeholderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Header from '@/components/dashboard/header';

export default function DashboardPage({
  searchParams,
}: {
  searchParams: { role?: string };
}) {
  const role = searchParams.role === 'admin' ? 'admin' : 'user';
  const dashboardBg = placeholderImages.find(p => p.id === 'dashboard-bg');

  return (
    <div className="relative min-h-screen bg-background/80">
      {dashboardBg && (
         <Image
          src={dashboardBg.imageUrl}
          alt={dashboardBg.description}
          fill
          className="object-cover -z-10 brightness-[.2]"
          data-ai-hint={dashboardBg.imageHint}
        />
      )}
      <Header />
      <main className="p-4 md:p-8 text-foreground">
        <DashboardClient role={role} />
      </main>
    </div>
  );
}
