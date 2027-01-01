const P = {
  facebook: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  x: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
};

const Instagram = () => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden>
    <defs><radialGradient id="rf-ig" cx="30%" cy="107%" r="150%"><stop offset="0" stopColor="#fdf497" /><stop offset=".05" stopColor="#fdf497" /><stop offset=".45" stopColor="#fd5949" /><stop offset=".6" stopColor="#d6249f" /><stop offset=".9" stopColor="#285AEB" /></radialGradient></defs>
    <rect x="0" y="0" width="24" height="24" rx="6.5" fill="url(#rf-ig)" />
    <rect x="5" y="5" width="14" height="14" rx="4.2" fill="none" stroke="#fff" strokeWidth="1.9" />
    <circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" strokeWidth="1.9" />
    <circle cx="16.4" cy="7.6" r="1.05" fill="#fff" />
  </svg>
);

const links = [
  { name: "Facebook", href: "https://facebook.com/", el: <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden><path d={P.facebook} fill="#1877F2" /></svg> },
  { name: "Instagram", href: "https://instagram.com/", el: <Instagram /> },
  { name: "YouTube", href: "https://youtube.com/", el: <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden><path d="M9.5 8.4v7.2L15.8 12z" fill="#fff" /><path d={P.youtube} fill="#FF0000" /></svg> },
  { name: "LinkedIn", href: "https://linkedin.com/", el: <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" aria-hidden><path d={P.linkedin} fill="#0A66C2" /></svg> },
  { name: "X", href: "https://x.com/", el: <svg viewBox="0 0 24 24" className="h-[15px] w-[15px]" aria-hidden><path d={P.x} fill="#000" /></svg> },
];

export default function SocialIcons() {
  return (
    <div className="flex gap-2.5">
      {links.map((l) => (
        <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.name} title={l.name}
          className="grid h-9 w-9 place-items-center rounded-full bg-white transition hover:-translate-y-0.5">{l.el}</a>
      ))}
    </div>
  );
}
