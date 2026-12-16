import "./Hero.scss";

// import { Carousel } from 'flowbite-react';
function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-5rem)] md:min-h-[800px] flex-col justify-end overflow-hidden bg-[#1b1a1a] mb-32">
      <video
        src="/live.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Voile + fondu vers le fond du site */}
      <div className="absolute inset-0 bg-[#1b1a1a]/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent from-30% to-[#1b1a1a]" />

      <div className="relative flex flex-col items-center md:flex-row md:justify-between gap-8 px-[6%] py-14">
        <h1 className="text-[clamp(44px,7vw,80px)] font-black uppercase leading-none text-white md:text-center">
          Live Lounge
        </h1>

        <a
          href="https://www.youtube.com/watch?v=ID_DE_LA_VIDEO"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[52px] items-center gap-3 rounded-md bg-[#e83e8c] px-7 font-bold text-[#141313] transition hover:brightness-110"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M7 4l14 8-14 8z" />
          </svg>
          Voir la session complète
        </a>
      </div>
    </section>
  );
}

export default Hero;
