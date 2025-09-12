import LoginForm from '@/components/auth/login-form';
import { placeholderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function LoginPage() {
  const loginBg = placeholderImages.find(p => p.id === 'login-bg');
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4 overflow-hidden">
      {loginBg && (
        <Image
          src={loginBg.imageUrl}
          alt={loginBg.description}
          fill
          className="object-cover -z-10 brightness-50 animate-slow-zoom"
          data-ai-hint={loginBg.imageHint}
          priority
        />
      )}
      <LoginForm />
    </main>
  );
}
