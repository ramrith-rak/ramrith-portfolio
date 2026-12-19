const SOCIAL_LINKS = [
  { name: "LinkedIn", href: "https://linkedin.com/in/ramrith-rak" },
  { name: "GitHub", href: "https://github.com/ramrith-rak" },
  { name: "Fastwork", href: "https://fastwork.com/user/ramrith" },
] as const;

export function Footer() {
  return (
    <footer id="contact" className="v4-footer">
      <div className="v4-container">
        <div className="v4-footer-inner">
          <h2 className="v4-h2 v4-footer-h2">Get in touch</h2>
          <a className="v4-link v4-footer-link" href="mailto:ramrith.rak@gmail.com">
            ramrith.rak@gmail.com <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="v4-footer-socials" aria-label="Social links">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.name}
              className="v4-link v4-footer-social-link"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.name} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
