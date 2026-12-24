import { getBusiness, getSocialLinks } from "@/features/content/queries";
import { SocialIcon } from "./social-icons";

export async function SocialSection() {
  const [{ socialHandle }, links] = await Promise.all([getBusiness(), getSocialLinks()]);
  return (
    <div>
      <h2>Connect With GINTAURA</h2>
      <p className="mt-5 max-w-[58ch]">
        Follow our journey, discover our products, and connect with us through our
        official social-media channels.
      </p>
      {links.length > 0 ? (
        <ul className="mt-7 flex flex-wrap gap-3">
          {links.map(({ platform, label, url }) => (
            <li key={platform}>
              <a
                href={url}
                data-contact={platform}
                className="flex min-h-13 items-center gap-3 rounded-full border-2 border-forest px-6 font-semibold text-forest hover:bg-forest hover:text-cream"
              >
                <SocialIcon platform={platform} />
                {label}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-lg">
          <strong className="font-serif text-2xl font-medium text-forest">{socialHandle}</strong>
          <br />
          Links to our official pages will appear here as they open.
        </p>
      )}
    </div>
  );
}
