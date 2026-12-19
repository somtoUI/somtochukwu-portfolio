
import { profile } from "@/content/profile";
import { LuMail, LuExternalLink } from "react-icons/lu";
import {
  FaWhatsapp,
  FaLinkedin,
  FaBehance,
  FaDribbble,
  FaGithub,
} from "react-icons/fa";

export function Contact() {
  const { email, phone, linkedin } = profile.contact;

 const socialIcons = {
  Behance: FaBehance,
  Dribbble: FaDribbble,
  GitHub: FaGithub,
};

  const items = [
    {
  label: "Email",
  href: email
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`
    : "",
  Icon: LuMail,
},
    {
  label: "WhatsApp",
  href: phone
    ? `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(
        "Hello Somtochukwu! I came across your portfolio and would love to connect."
      )}`
    : "",
  Icon: FaWhatsapp,
},
    {
      label: "LinkedIn",
      href: linkedin,
      Icon: FaLinkedin,
    },
    ...profile.otherLinks.map((link) => ({
      label: link.label,
      href: link.url,
      Icon:
        socialIcons[link.label as keyof typeof socialIcons] ??
        LuExternalLink,
    })),
  ].filter((item) => item.href);

  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="on-dark scroll-mt-16 bg-ink text-paper"
    >
      <div className="wrap py-16 sm:py-24">
        <h2
          id="contact-title"
          className="max-w-3xl text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl"
        >
          Have a product problem worth solving? Let’s talk.
        </h2>

        <div className="mt-12 border-t border-white/30 pt-8">
          <p className="mb-6 text-xs uppercase tracking-[0.18em] text-white/60">
            Find me online
          </p>

          <div className="flex flex-wrap gap-4">
            {items.map((item) => {
              const Icon = item.Icon;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  target={
                    item.href.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="flex h-12 w-12 items-center justify-center border border-white/30 transition-colors hover:bg-paper hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
                >
                  <Icon size={21} />
                </a>
              );
            })}
          </div>
        </div>

        <p className="mt-12 text-sm text-white/70">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
