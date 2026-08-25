import { IconGithub, IconLinkedin, IconX, IconMail } from "./icons/SocialIcons";

/**
 * Row of circular social buttons.
 * Update the `href` values below with your real profile links.
 */
const links = [
  { name: "GitHub", href: "https://github.com/", Icon: IconGithub },
  { name: "LinkedIn", href: "https://linkedin.com/", Icon: IconLinkedin },
  { name: "X (Twitter)", href: "https://x.com/", Icon: IconX },
  { name: "Email", href: "mailto:mehwish@example.com", Icon: IconMail },
];

function SocialLinks() {
  return (
    <ul className="flex items-center justify-center gap-3">
      {links.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            aria-label={name}
            title={name}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white/60 text-ink/60 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-accent hover:text-white hover:shadow-md"
          >
            <Icon className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default SocialLinks;
