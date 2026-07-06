import Link from 'next/link';
import { ArrowRight, Camera, QrCode, Sparkles, Timer } from 'lucide-react';
import QRCode from 'qrcode';

const scanUrl = 'https://bitelee.app';

async function createQrImage(url: string) {
  return await QRCode.toDataURL(url, {
    width: 240,
    margin: 2,
    color: {
      dark: '#f97316',
      light: '#111111',
    },
  });
}

export default async function QRPage() {
  const qrDataUrl = await createQrImage(scanUrl);

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-4 py-6 sm:px-6 lg:px-8">
      <section className="overflow-hidden rounded-[32px] border border-orange-500/20 bg-neutral-900/85 shadow-glow backdrop-blur">
        <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[1fr_0.95fr]">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-sm text-orange-300">
              <Camera className="h-4 w-4" />
              Scan to order in seconds
            </div>
            <div>
              <h1 className="text-3xl font-semibold text-white sm:text-4xl">
                Gym-ready ordering for post-workout fuel.
              </h1>
              <p className="mt-3 text-base leading-7 text-neutral-300">
                Place a fast, macro-conscious order from the floor. This QR flow is designed for gyms, studios, and recovery spaces where convenience matters.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-neutral-950/70 p-4">
                <div className="flex items-center gap-2 text-sm text-neutral-400">
                  <Sparkles className="h-4 w-4 text-orange-400" />
                  Fast checkout
                </div>
                <p className="mt-2 text-2xl font-semibold text-white">Under 60s</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-neutral-950/70 p-4">
                <div className="flex items-center gap-2 text-sm text-neutral-400">
                  <Timer className="h-4 w-4 text-orange-400" />
                  Delivery ready
                </div>
                <p className="mt-2 text-2xl font-semibold text-white">18 min</p>
              </div>
            </div>

            <Link
              href="/"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Explore the menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-col items-center justify-center rounded-[28px] border border-white/10 bg-neutral-950/80 p-5">
            <div className="rounded-2xl border border-orange-500/30 bg-orange-500/10 p-4">
              <img src={qrDataUrl} alt="BiteLee QR code" className="h-56 w-56 rounded-xl" />
            </div>
            <div className="mt-4 text-center">
              <div className="flex items-center justify-center gap-2 text-sm text-neutral-400">
                <QrCode className="h-4 w-4 text-orange-400" />
                Scan this code at the gym
              </div>
              <p className="mt-2 text-sm text-neutral-500">Use it for posters, locker screens, and front-desk signage.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
