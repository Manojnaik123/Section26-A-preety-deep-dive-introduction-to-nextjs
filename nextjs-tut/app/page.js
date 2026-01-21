import Link from 'next/link';

import Header from '@/app/Header';

export default function Home() {
  return (
    <main>
      <Header/>
      <p>🔥 Let&apos;s get started! 🔥</p>
      <Link href="/about">about us </Link>
    </main>
  );
}

