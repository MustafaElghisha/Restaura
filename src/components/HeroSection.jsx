import video from "../assets/hero.mp4";
import hero from "../assets/hero.jpeg";
import logo from "../assets/logo.png";

export default function HeroSection() {
  return (
    <section className="relative h-svh items-center justify-center">
      <div className="absolute inset-0 -z-20 size-full overflow-hidden">
        <video
          src={video}
          className="size-full object-cover"
          muted
          autoPlay
          loop
          playsInline
          poster={hero}
        ></video>
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-transparent from-70% to-black"></div>
      <div className="relative z-20 flex h-screen flex-col justify-end pb-20">
        <img src={logo} alt="restaura" className="w-full p-4" />
        <p className="p-4 text-lg tracking-tighter text-white"> Paris</p>
      </div>
    </section>
  );
}
