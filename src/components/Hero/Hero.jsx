import "./Hero.scss";
import HeroVideo from "./HeroVideo";

// import { Carousel } from 'flowbite-react';
function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-7rem)] md:min-h-[700px] flex-col justify-end overflow-hidden bg-[#1b1a1a] mb-32">
      <HeroVideo />
      {/* <video
        src="/live.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      /> */}
      {/* Voile + fondu vers le fond du site */}
      <div className="absolute inset-0 bg-[#1b1a1a]/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent from-45% to-[#1b1a1a]" />

      {/* <div className="relative flex flex-col items-center md:flex-row md:justify-between gap-8 px-[6%] py-14">
        <h1 className="text-[clamp(44px,7vw,80px)] font-black uppercase leading-none text-white md:text-center">
          Live Lounge
        </h1>

        <a
          href="https://www.youtube.com/watch?v=EIzUX64MRQE"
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
      </div> */}

      {/* Version H */}

      <div className="absolute inset-x-6 bottom-10 flex flex-col items-start md:bottom-14 md:left-[6%] ">
        <h1 className="flex flex-col items-start gap-1.5 text-5xl md:text-7xl ">
          <span className="tape bg-[#f1eee8] text-[#1b1a1a] ">live lounge</span>
          <span className="tape bg-[#e83e8c] text-[#141313] ">session</span>
        </h1>
        <a
          href="https://www.youtube.com/watch?v=EIzUX64MRQE"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 mt-5 inline-block min-h-11 transition-transform hover:scale-105 md:ml-6"
        >
          <span className="tape  bg-[#1b1a1a] text-xl text-white md:text-2xl`">en entier sur youtube →</span>
        </a>
      </div>
    </section>
  );
}

export default Hero;
