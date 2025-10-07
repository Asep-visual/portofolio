// Portfolio.jsx — Fixed single-file React component
// ------------------------------------------------------------
// This file replaces the previous content and fixes a runtime error
// (React error #130: rendering an object instead of a valid element/string/number).
// Key fixes made:
//  - Restored a valid React component export (previous document contained only comments).
//  - Removed any risky constructs that might pass plain objects into JSX.
//  - Added defensive helpers (SafeString, SafeInitial) so rendering never injects raw objects.
//  - Avoided external dependencies (no framer-motion or icon libraries) to keep the component self-contained.
//
// How to use:
// 1. Place this file inside a React project (Create React App / Vite / Next.js page).
// 2. This component uses Tailwind utility classes for styling. If you don't use Tailwind, convert classes to your CSS.
// 3. Replace PROFILE, SKILLS, PROJECTS data with your real content.

import React from 'react';

// ---------- Sample data (replace these with your real data) ----------
const PROFILE = {
  name: 'Asep Mukhlis',
  title: 'Desainer & Frontend Developer',
  location: 'Kota Tasikmalaya, Indonesia',
  bio:
    'Halo! Saya seorang pembuat produk digital yang memadukan estetika dan kegunaan. Saya fokus pada interface yang bersih, interaksi halus, dan pengalaman pengguna yang berdampak.',
  email: 'email@domain.com',
  resume: '#',
};

const SKILLS = ['UI/UX Design', 'React', 'TypeScript', 'Tailwind CSS', 'Responsive Design', 'Figma'];

const PROJECTS = [
  {
    id: 1,
    title: 'Sistem Reservasi Cafe',
    desc: 'Landing page & dashboard admin untuk reservasi, notifikasi, dan manajemen meja.',
    tags: ['React', 'Tailwind', 'Node.js'],
    link: '#',
  },
  {
    id: 2,
    title: 'Portfolio Fotografi',
    desc: 'Galeri interaktif dengan lazy loading dan filter kategori.',
    tags: ['Next.js', 'Framer Motion'],
    link: '#',
  },
  {
    id: 3,
    title: 'Aplikasi Catatan Mini',
    desc: 'Aplikasi PWA untuk menulis catatan cepat, offline-ready.',
    tags: ['PWA', 'IndexedDB'],
    link: '#',
  },
];

// ---------- Defensive helpers to avoid passing objects into JSX ----------
function SafeString(value) {
  // Always convert the value to a safe string. If object, JSON.stringify it as a fallback.
  if (value === null || value === undefined) return '';
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return String(value);
  try {
    return JSON.stringify(value);
  } catch (e) {
    return '';
  }
}

function SafeInitial(name) {
  if (!name) return 'U';
  try {
    const first = String(name).trim().split(' ')[0];
    return first && first[0] ? first[0].toUpperCase() : 'U';
  } catch (e) {
    return 'U';
  }
}

export default function Portfolio() {
  const initial = SafeInitial(PROFILE.name);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      <header className="max-w-5xl mx-auto p-6 sm:p-8">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-pink-500 flex items-center justify-center text-white font-semibold"
              aria-hidden
            >
              {initial}
            </div>
            <div>
              <div className="text-lg font-semibold">{SafeString(PROFILE.name)}</div>
              <div className="text-sm text-gray-500">{SafeString(PROFILE.title)}</div>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            <a
              href={SafeString(PROFILE.resume) || '#'}
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 border border-gray-200 shadow-sm text-sm hover:shadow-md"
            >
              Resume
            </a>
            <a
              href={`mailto:${SafeString(PROFILE.email)}`}
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 bg-indigo-600 text-white text-sm hover:bg-indigo-700"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-6 sm:px-8 pb-16">
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow">
            <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">{SafeString(PROFILE.name)}</h1>
            <p className="mt-3 text-gray-600 max-w-prose whitespace-pre-line">{SafeString(PROFILE.bio)}</p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500">Lokasi</h3>
                <div className="mt-1 text-gray-700">{SafeString(PROFILE.location)}</div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-500">Peran</h3>
                <div className="mt-1 text-gray-700">{SafeString(PROFILE.title)}</div>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-semibold">Proyek Unggulan</h2>
              <div className="mt-4 grid gap-4">
                {Array.isArray(PROJECTS) && PROJECTS.length > 0 ? (
                  PROJECTS.map((p) => {
                    const id = p && (p.id || p.title) ? SafeString(p.id || p.title) : undefined;
                    const tags = Array.isArray(p.tags) ? p.tags : [];

                    return (
                      <article
                        key={id || Math.random()}
                        className="group p-4 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow bg-gradient-to-b from-white to-gray-50"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg font-semibold">{SafeString(p.title)}</h3>
                            <p className="mt-1 text-sm text-gray-600">{SafeString(p.desc)}</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {tags.map((t, idx) => (
                                <span key={String(t) + '-' + idx} className="text-xs px-2 py-1 rounded-full border text-gray-600">
                                  {SafeString(t)}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="ml-4 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <a href={SafeString(p.link) || '#'} className="text-sm font-medium">
                              Lihat
                            </a>
                          </div>
                        </div>
                      </article>
                    );
                  })
                ) : (
                  <div className="text-sm text-gray-500">Belum ada proyek — tambahkan proyek di file.</div>
                )}
              </div>
            </div>
          </div>

          <aside className="bg-white rounded-2xl p-6 shadow">
            <div className="flex flex-col items-start gap-4">
              <div className="w-full text-center">
                <div className="w-28 h-28 rounded-full mx-auto bg-gray-100 flex items-center justify-center text-2xl font-semibold">Foto</div>
              </div>

              <div className="w-full">
                <h4 className="text-sm font-medium text-gray-500">Keahlian</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {Array.isArray(SKILLS) && SKILLS.length > 0 ? (
                    SKILLS.map((s, i) => (
                      <span key={String(s) + '-' + i} className="text-xs px-3 py-1 rounded-full bg-gray-100">
                        {SafeString(s)}
                      </span>
                    ))
                  ) : (
                    <div className="text-sm text-gray-500">Keahlian belum ditambahkan</div>
                  )}
                </div>
              </div>

              <div className="w-full">
                <h4 className="text-sm font-medium text-gray-500">Hubungi</h4>
                <div className="mt-2 flex flex-col gap-2">
                  <a href={`mailto:${SafeString(PROFILE.email)}`} className="inline-flex items-center gap-2 px-3 py-2 rounded-md border">
                    {SafeString(PROFILE.email)}
                  </a>
                  <div className="flex gap-3 mt-2">
                    <a href="#" aria-label="github" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border">
                      GitHub
                    </a>
                    <a href="#" aria-label="linkedin" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border">
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              <div className="w-full mt-4">
                <a href={SafeString(PROFILE.resume) || '#'} className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border">
                  Download CV
                </a>
              </div>
            </div>
          </aside>
        </section>

        <section className="mt-10">
          <div className="bg-white rounded-2xl p-6 shadow grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <h3 className="text-lg font-semibold">Tentang Saya</h3>
              <p className="mt-2 text-gray-600">{SafeString('Saya suka memecahkan masalah lewat desain dan kode. Saya tertarik pada pembuatan produk yang berguna, mudah digunakan, dan terasa menyenangkan saat dipakai.')}</p>
            </div>

            <div className="flex flex-col gap-2">
              <div>
                <h4 className="text-sm font-medium text-gray-500">Status</h4>
                <div className="mt-1 text-gray-700">Buka untuk proyek baru</div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-500">Harga</h4>
                <div className="mt-1 text-gray-700">Sesuai negosiasi</div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="text-center text-sm text-gray-500">
            <p>Ingin saya sesuaikan lebih lanjut? Misalnya: warna, font, tata letak grid, atau konversi jadi HTML/CSS statis — bilang saja fitur apa yang mau diubah.</p>
          </div>
        </section>
      </main>

      <footer className="border-t bg-white">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 py-6 flex items-center justify-between text-sm text-gray-500">
          <div>© {new Date().getFullYear()} {SafeString(PROFILE.name)}. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
