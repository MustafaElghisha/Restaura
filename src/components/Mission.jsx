import missonImg from "../assets/mission.jpeg";
import mission from "../assets/mission.mp4";
import { MISSION } from "../constants";

export default function Mission() {
  return (
    <section id="mission">
      <div className="conatiner mx-auto max-w-7xl text-center">
        <h2 className="mb-8 text-3xl lg:text-4xl">Our Misson</h2>
        <div className="relative flex items-center justify-center">
          <video
            src=""
            className="w-full rounded-3xl"
            autoPlay
            muted
            loop
            playsInline
            poster={missonImg}
          >
            <source src={mission} type="video/mp4" />
          </video>
          <div className="absolute h-full w-full rounded-3xl bg-black/40"></div>
          <p className="absolute max-w-lg tracking-tighter lg:text-3xl">
            {MISSION}
          </p>
        </div>
      </div>
    </section>
  );
}
