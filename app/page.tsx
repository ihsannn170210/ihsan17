"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [isOpened, setIsOpen] = useState(false);

  return (
    <div className="m-0 min-h-screen w-full bg-white p-0 text-black">



      <header className="px-6 py-5 md:px-12">

        <div className="flex items-center justify-between text-black">

          {/* LOGO */}
          <Image
            src="/linksoslogo.png"
            alt="Logo Linksos"
            width={180}
            height={80}
            className="h-20 w-auto"
          />

          {/* MENU DESKTOP */}
          <div className="hidden items-center gap-8 md:flex">

            <div className="cursor-pointer font-serif text-lg font-bold">
              TENTANG KAMI ˅
            </div>

            <div className="cursor-pointer font-serif text-lg font-bold">
              KEMITRAAN
            </div>

            <div className="cursor-pointer font-serif text-lg font-bold">
              PROGRAM ˅
            </div>

            <div className="cursor-pointer font-serif text-lg font-bold">
              ANNUAL REPORT ˅
            </div>

            <div className="cursor-pointer font-serif text-lg font-bold">
              BANTUAN ˅
            </div>

            {/* BAHASA */}
            <div className="flex cursor-pointer items-center gap-2">

              <div className="h-6 w-9 border">
                <div className="h-1/2 bg-red-500"></div>
                <div className="h-1/2 bg-white"></div>
              </div>

              ˅
            </div>

            {/* SEARCH */}
            <div className="cursor-pointer text-2xl">
              ⌕
            </div>

          </div>


          {/* MENU MOBILE */}
          <button
            onClick={() => setIsOpen(!isOpened)}
            className="block md:hidden"
          >
            <Image
              src="/menu (1).svg"
              alt="Menu"
              width={25}
              height={25}
            />
          </button>

        </div>


        {/* MOBILE MENU */}
        {isOpened && (
          <div className="mt-5 flex flex-col border-t pt-4 text-black md:hidden">

            <div className="cursor-pointer px-4 py-3 hover:bg-gray-100">
              TENTANG KAMI
            </div>

            <div className="cursor-pointer px-4 py-3 hover:bg-gray-100">
              KEMITRAAN
            </div>

            <div className="cursor-pointer px-4 py-3 hover:bg-gray-100">
              PROGRAM
            </div>

            <div className="cursor-pointer px-4 py-3 hover:bg-gray-100">
              ANNUAL REPORT
            </div>

            <div className="cursor-pointer px-4 py-3 hover:bg-gray-100">
              BANTUAN
            </div>

          </div>
        )}

      </header>



      {/* GARIS */}

      <div className="border-b border-gray-200"></div>



      {/* BANNER VIDEO */}


      <section className="mx-auto mt-4 max-w-[1350px] px-4">

        <a
          href="https://youtu.be/z0b5KV7_U7g"
          target="_blank"
          rel="noopener noreferrer"
          className="group block"
        >

          <div className="relative aspect-video overflow-hidden">

            {/* GAMBAR VIDEO */}
            <Image  
              src="/Cuplikan layar 2026-08-15 114603.jpg"
              alt="Omah Difabel LINKSOS Menyulam Asa di Masa Pandemi"
              fill
              priority
              className="object-cover"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-black/20"></div>


            {/* JUDUL */}
            <div className="absolute left-5 top-5 z-10 flex items-start gap-3 text-white md:left-8 md:top-5">

              <Image
                src="/channelprofile.jpg"
                alt="Logo LINKSOS"
                width={50}
                height={50}
                className="h-[50px] w-[50px] rounded-full bg-white object-contain p-1"
              />

              <div>

                <h1 className="text-lg font-bold leading-tight drop-shadow-md md:text-2xl">
                  Omah Difabel LINKSOS Menyulam Asa di Masa Pandemi
                </h1>

                <p className="mt-1 text-sm md:text-base">
                  Difabel Pecinta Alam LINKSOS
                </p>

              </div>

            </div>


            {/* PLAY BUTTON */}
            <div className="absolute inset-0 z-10 flex items-center justify-center">

              <div className="flex h-16 w-24 items-center justify-center rounded-xl bg-red-600 text-4xl text-white shadow-lg transition duration-300 group-hover:scale-110 group-hover:bg-red-700">
                ▶
              </div>

            </div>


            {/* SHARE + HISTORY */}
            <div className="absolute bottom-4 left-5 z-10 flex items-center gap-1">

              <div className="flex h-12 w-16 items-center justify-center rounded-full bg-black/40 text-2xl text-white backdrop-blur-sm">
                ↗
              </div>

              <div className="flex h-12 w-16 items-center justify-center rounded-full bg-black/40 text-2xl text-white backdrop-blur-sm">
                ◷
              </div>

            </div>


            {/* WATCH ON YOUTUBE */}
            <div className="absolute bottom-4 right-5 z-10">

              <div className="flex items-center gap-2 rounded-full bg-black/50 px-6 py-3 text-white backdrop-blur-sm">

                <span className="text-sm md:text-lg">
                  Watch on
                </span>

                <span className="text-sm font-bold md:text-lg">
                  ▶ YouTube
                </span>

              </div>

            </div>

          </div>

        </a>



        {/* SOCIAL MEDIA */}


        <div className="flex justify-center gap-2 py-6">

          {/* FACEBOOK */}
          <a
            href="#"
            className="flex h-16 w-16 items-center justify-center rounded-md bg-gray-300 transition hover:bg-gray-600"
          >
            <Image
              src="/facebook.jpg"
              alt="Facebook"
              width={35}
              height={35}
            />
          </a>


          {/* YOUTUBE */}
          <a
            href="https://youtu.be/kJZn5-0Pdl0"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-16 w-16 items-center justify-center rounded-md bg-gray-300 transition hover:bg-gray-600 "
          >
            <Image
              src="/youtube.png"
              alt="YouTube"
              width={35}
              height={35}
            />
          </a>


          {/* INSTAGRAM */}
          <a
            href="#"
            className="flex h-16 w-16 items-center justify-center rounded-md bg-gray-300 transition hover:bg-gray-600"
          >
            <Image
              src="/logoig.png"
              alt="Instagram"
              width={35}
              height={35}
            />
          </a>

        </div>

      </section>


      {/* CONTENT */}
      <section className="mx-auto max-w-[1350px] px-4 py-20 text-black">

        <h1 className="text-center font-serif text-4xl font-bold md:text-5xl">
          Pusat Pemberdayaan Disabilitas
        </h1>

        <p className="mt-8 text-justify font-serif text-xl leading-relaxed md:text-2xl">
          Lingkar Sosial Indonesia (LINKSOS) adalah pusat pemberdayaan disabilitas
          di Jawa Timur yang mengembangkan model pemberdayaan berbasis sumber daya
          masyarakat dan kolaborasi lintas sektor melalui pemberdayaan ekonomi,
          kesehatan, pendidikan, lingkungan hidup, serta budaya dan literasi.
        </p>

        <div className="mt-8 flex items-center gap-5">

          <Image
            src="/KEN-KERTA.jpeg"
            alt="Ken Kerta"
            width={80}
            height={80}
            className="h-20 w-20 rounded-full object-cover"
          />

          <div>
            <p className="text-xl">
              Ken Kerta
            </p>

            <p className="text-lg">
              Founder Lingkar Sosial Indonesia
            </p>
          </div>

        </div>

      </section>
      <main className="w-full">

        {/*  DESKRIPSI LINKSOS */}
        <section className="mx-auto max-w-[1350px] px-4 py-10 text-black">

          {/* PARAGRAF */}
          <p className="font-serif text-xl leading-relaxed md:text-2xl">
            Berdiri sejak 2014, LINKSOS konsisten mendampingi berbagai ragam
            disabilitas melalui model Omah Difabel, Posyandu Disabilitas,
            Gugusdepan Inklusif, Difabel Pecinta Alam, Aksara Inklusi, serta
            berbagai kelompok dampingan. Organisasi ini memberikan perhatian
            khusus kepada penyandang cerebral palsy, autisme, disabilitas mental
            psikososial, dan disabilitas akibat kusta yang masih mengalami stigma
            berlapis.
          </p>

          {/* POSYANDU DISABILITAS  */}
          <div className="mt-14 grid items-center gap-10 md:grid-cols-2">

            {/* GAMBAR */}
            <div>
              <Image
                src="/foto4.jpeg"
                alt="Posyandu Disabilitas"
                width={700}
                height={450}
                className="w-full object-cover"
              />
            </div>


            {/* TEKS */}
            <div>

              <h2 className="text-center font-serif text-4xl font-bold">
                Posyandu Disabilitas
              </h2>

              <p className="mt-6 font-serif text-xl leading-relaxed">
                Posyandu Disabilitas merupakan layanan kesehatan dan pemberdayaan
                bagi penyandang disabilitas yang melibatkan masyarakat dan berbagai
                pihak terkait.
                <span className="text-red-500">
                  {" "}Selengkapnya&gt;&gt;
                </span>
              </p>

            </div>

          </div>
          {/* ================= Gugusdepan Inklusif ================= */}
          <div className="mt-14 grid items-center gap-10 md:grid-cols-2">

            {/* GAMBAR */}
            <div>
              <Image
                src="/foto3.jpeg"
                alt="Gugusdepan Inklusif"
                width={700}
                height={450}
                className="w-full object-cover"
              />
            </div>


            {/* TEKS */}
            <div>

              <h2 className="text-center font-serif text-4xl font-bold">
                Gugusdepan Inklusif
              </h2>

              <p className="mt-6 font-serif text-xl leading-relaxed">
                Gugusdepan Inklusif Lingkar Sosial adalah wadah pendidikan
                kepramukaan inklusif yang membangun kemandirian, kepemimpinan,
                dan kepedulian sosial bagi penyandang disabilitas di luar sekolah.

              </p>

            </div>

          </div>
          {/* ================= Difabel Pecinta Alam (Difpala)================= */}
          <div className="mt-14 grid items-center gap-10 md:grid-cols-2">

            {/* GAMBAR */}
            <div>
              <Image
                src="/foto2.jpeg"
                alt="Difabel Pecinta Alam"
                width={700}
                height={450}
                className="w-full object-cover"
              />
            </div>


            {/* TEKS */}
            <div>

              <h2 className="text-center font-serif text-4xl font-bold">
                Difabel Pecinta Alam (Difpala)
              </h2>

              <p className="mt-6 font-serif text-xl leading-relaxed">
                Difpala merupakan kelompok disabilitas pecinta alam dengan
                kegiatan utama mendaki (hiking), menghijaukan (konservasi),
                dan memberdayakan (pemberdayaan) serta pengurangan risiko bencana.

              </p>

            </div>

          </div>
         
          {/* ================= POS-POS TERBARU ================= */}
          <section className="mx-auto max-w-[1350px] px-4 py-16 text-black">

            <h2 className="font-serif text-2xl font-bold">
              Pos-pos Terbaru
            </h2>

            <div className="ml-16 mt-2 flex flex-col font-serif text-xl leading-relaxed text-red-500">

              <a href="#" className="hover:text-red-700">
                Aksi Difpala: Pentas Seni dan Dongeng Satwa, Peringati Hari Gajah Sedunia 2026
              </a>

              <a href="#" className="hover:text-red-700">
                Pelatihan Pendampingan Disabilitas dan Etika Interaksi Tematik Advokasi Ruang Sipil
              </a>

              <a href="#" className="hover:text-red-700">
                Gunung Wedon: Difabel Menjaga Alam | Episode 1 Mendaki Keterbatasan
              </a>

              <a href="#" className="hover:text-red-700">
                Inisiasi dan Replikasi Posyandu Disabilitas di Malang Raya Tahun 2019 – 2026
              </a>

              <a href="#" className="hover:text-red-700">
                Replikasi Posyandu Disabilitas di Kota Batu Tahun 2026
              </a>

            </div>

          </section>


          {/* ================= DUKUNG DAN DONASI ================= */}
          <section className="mx-auto max-w-[1350px] px-4 py-16 text-black">

            {/* JUDUL */}
            <h2 className="mb-10 text-center font-serif text-4xl font-bold md:text-5xl">
              Dukung dan Donasi
            </h2>


            {/* ISI */}
            <div className="grid items-center gap-8 md:grid-cols-[320px_1fr]">

              {/* GAMBAR */}
              <div>
                <Image
                  src="/donasi.jpeg"
                  alt="Dukung dan Donasi"
                  width={320}
                  height={200}
                  className="h-auto w-full object-cover"
                />
              </div>


              {/* TEXT */}
              <div>
                <p className="font-serif text-xl leading-relaxed md:text-2xl">
                  Setiap rupiah yang anda donasikan bermanfaat bagi keberlangsungan
                  program kami. Donasi melalui rekening Yayasan Lingkar Sosial
                  Indonesia. BRI Nomor rekening: 0344 – 01 – 044576 – 53 – 2.
                  Informasi lebih lanjut hubungi WA 0857-6463-9993, email
                  info.lingkarsosial@gmail.com.
                </p>
              </div>

            </div>

          </section>


        </section>
      </main>



   

    </div>
  );
}