import { useState } from "react";
import { motion } from "framer-motion";

export default function Website() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [
    { href: "#home", label: "Beranda" },
    { href: "#tentang", label: "Tentang" },
    { href: "#program", label: "Program" },
    { href: "#fasilitas", label: "Fasilitas" },
    { href: "#alur", label: "Alur" },
    { href: "#galeri", label: "Galeri" },
    { href: "#ulasan", label: "Ulasan" },
    { href: "#kontak", label: "Kontak" },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur bg-purple-100/90 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#home" className="flex items-center gap-3 font-semibold">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-purple-600 text-white">LB</span>
              <span>Lab Kewirausahaan & Inkubator FEIS UIN Suska Riau</span>
            </a>
            <nav className="hidden md:flex items-center gap-6">
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="text-sm hover:text-purple-900 transition-colors">
                  {n.label}
                </a>
              ))}
              <a href="#kontak" className="rounded-2xl bg-purple-600 text-white px-4 py-2 text-sm font-medium hover:opacity-90">
                Hubungi Kami
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-purple-800"
            >
              Laboratorium Kewirausahaan & Inkubator Bisnis<br/>FEIS UIN Suska Riau
            </motion.h1>
            <p className="mt-4 text-lg text-gray-600">
              Wadah pembelajaran holistik untuk melahirkan wirausahawan kreatif, inovatif, dan berakhlak.
            </p>
          </div>
        </div>
      </section>

      {/* GALERI */}
      <section id="galeri" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-purple-800 text-center">Galeri Kegiatan</h2>
          <p className="mt-3 text-gray-600 text-center">Dokumentasi kegiatan mahasiswa akan segera hadir di sini.</p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-square rounded-2xl bg-purple-100 flex items-center justify-center text-gray-500 text-sm">
                Foto Kegiatan
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ULASAN */}
      <section id="ulasan" className="py-20 bg-purple-50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-purple-800 text-center">Ulasan Pengunjung</h2>
          <p className="mt-3 text-gray-600 text-center">Silakan tinggalkan komentar, saran, atau pengalaman Anda di sini.</p>
          <div className="mt-10">
            <div id="disqus_thread"></div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="kontak" className="py-20 bg-purple-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border bg-white p-6 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-bold text-purple-800">Hubungi Kami</h2>
            <p className="mt-3 text-gray-600">
              Panam, Jl. HR. Soebrantas No.Km. 15, RW.15, Simpang Baru, Kota Pekanbaru, Riau 28293
            </p>
            <p className="mt-2">📧 <a href="mailto:laborwirausahadanbisnis@gmail.com" className="underline">laborwirausahadanbisnis@gmail.com</a></p>
            <p>📱 <a href="https://wa.me/6281378363052" className="underline">+62 813-7836-3052</a></p>
            <div className="mt-6 rounded-2xl overflow-hidden border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.650834744569!2d101.37922407496561!3d0.46682356381327786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31d5af81a15ff4ef%3A0x4bb5a8e3a7c33d0a!2sUIN%20Sultan%20Syarif%20Kasim%20Riau!5e0!3m2!1sid!2sid!4v1693909482001!5m2!1sid!2sid"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t bg-purple-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-sm flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Laboratorium Kewirausahaan & Inkubator Bisnis FEIS UIN Suska Riau</p>
          <p className="text-gray-600">Didasarkan pada SK Rektor No. 769 Tahun 2025</p>
        </div>
      </footer>
    </div>
  );
}
