import { SOCIAL_MEDIA_LINKS } from "../constants";

export default function Footer() {
  return (
    <footer className="mt-20 mb-8">
      <div className="flex items-center justify-center gap-8">
        {SOCIAL_MEDIA_LINKS.map((link, index) => (
          <a href={link.href} key={index} target="_blank">
            {link.icon}
          </a>
        ))}
      </div>
      <p className="mt-8 text-center tracking-tighter text-neutral-500">
        &copy;compileTab. All rights reserved
      </p>
    </footer>
  );
}
