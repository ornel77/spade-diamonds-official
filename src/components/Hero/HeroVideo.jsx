import { useEffect, useRef } from "react";

const HeroVideo = () => {
  // const videoRef = useRef(null);

  // useEffect(() => {
  //   const video = videoRef.current;
  //   const mediaQuery = window.matchMedia("(min-width: 768px)");

  //   const updateVideo = () => {
  //     const src = mediaQuery.matches ? "live.mp4" : "live_mobile.mp4";

  //     if (video.dataset.Src === src) return

  //     video.dataset.src = src
  //     video.src = src
  //     video.load()

  //     video.play().catch(() => {})
  //   };

  //   updateVideo()

  //   mediaQuery.addEventListener("change", updateVideo)

  //   return () => {
  //     mediaQuery.removeEventListener("change", updateVideo)
  //   }
  // }, []);
  return (
    <video
        // ref={videoRef}
        src="/live_mobile.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
  )
};
export default HeroVideo;
