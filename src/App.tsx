import { FormEvent, useEffect, useState } from 'react';
import { ChevronDown, Globe, Menu, X, Check } from 'lucide-react';
import heroPortrait from './assets/images/hero-portrait.png';
import contactPortrait from './assets/images/contact-portrait.png';
import aboutPortrait from './assets/images/about-portrait.png';
import {
  Language,
  PageRoute,
  SITE_CONTENT,
  WORK_CATEGORIES,
} from './data/content';
import { WavyMarquee } from './components/WavyMarquee';

export default function App() {
  const [page, setPage] = useState<PageRoute>('home');
  const [lang, setLang] = useState<Language>('en');
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state
  const [fullName, setFullName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [sendFailedFallback, setSendFailedFallback] = useState(false);

  const navCopy = SITE_CONTENT.nav[lang];
  const homeCopy = SITE_CONTENT.home[lang];
  const aboutCopy = SITE_CONTENT.about[lang];
  const contactCopy = SITE_CONTENT.contact[lang];

  const navigateTo = (nextPage: PageRoute) => {
    setPage(nextPage);
    setMobileMenuOpen(false);
    setLangMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const closeMenus = () => setLangMenuOpen(false);
    if (langMenuOpen) {
      window.addEventListener('click', closeMenus);
    }
    return () => window.removeEventListener('click', closeMenus);
  }, [langMenuOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONTENT.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      navigateTo('contact');
    }
  };

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !senderEmail.trim() || !message.trim()) {
      setFormError(
        lang === 'en'
          ? 'Please complete all required fields.'
          : 'Compila tutti i campi obbligatori.'
      );
      return;
    }

    setFormError('');
    setIsSending(true);
    setSendFailedFallback(false);

    try {
      const response = await fetch(SITE_CONTENT.formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: fullName.trim(),
          email: senderEmail.trim(),
          message: message.trim(),
          _subject: `Nuovo messaggio dal sito — ${fullName.trim()}`,
          _replyto: senderEmail.trim(),
          _template: 'table',
        }),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setFormSubmitted(true);
    } catch {
      setSendFailedFallback(true);
      setFormError(contactCopy.errorSend);
    } finally {
      setIsSending(false);
    }
  };

  const mailtoHref = `mailto:${SITE_CONTENT.email}?subject=${encodeURIComponent(
    `Messaggio dal sito — ${fullName || 'Portfolio'}`
  )}&body=${encodeURIComponent(
    `${message}\n\n— ${fullName}${senderEmail ? ` (${senderEmail})` : ''}`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#D84B39] text-[#141414]">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 w-full bg-[#D84B39]">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 md:px-12 lg:px-16 py-6">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-left text-[17px] sm:text-[19px] font-bold tracking-tight text-[#141414] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-80 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBEE78]"
          >
            {SITE_CONTENT.brand}
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 lg:gap-7 text-[15px] text-[#141414]"
          >
            <button
              type="button"
              onClick={() => navigateTo('about')}
              className={`whitespace-nowrap shrink-0 cursor-pointer hover:underline underline-offset-4 transition-all ${
                page === 'about' ? 'underline' : ''
              }`}
            >
              {navCopy.about}
            </button>

            <button
              type="button"
              onClick={() => navigateTo('contact')}
              className={`whitespace-nowrap shrink-0 cursor-pointer hover:underline underline-offset-4 transition-all ${
                page === 'contact' ? 'underline' : ''
              }`}
            >
              {navCopy.contact}
            </button>

            {/* Language Switcher */}
            <div className="relative shrink-0" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-expanded={langMenuOpen}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer hover:opacity-75 transition-opacity"
              >
                <Globe className="h-4 w-4 stroke-[1.75]" />
                <span>{navCopy.langLabel}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white py-1.5 shadow-lg border border-black/10 z-50">
                  <button
                    type="button"
                    onClick={() => {
                      setLang('en');
                      setLangMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm hover:bg-[#FBEE78]/40 cursor-pointer ${
                      lang === 'en' ? 'font-bold text-[#D84B39]' : 'text-[#141414]'
                    }`}
                  >
                    <span>English</span>
                    {lang === 'en' && <Check className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLang('it');
                      setLangMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm hover:bg-[#FBEE78]/40 cursor-pointer ${
                      lang === 'it' ? 'font-bold text-[#D84B39]' : 'text-[#141414]'
                    }`}
                  >
                    <span>Italiano</span>
                    {lang === 'it' && <Check className="h-3.5 w-3.5" />}
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden flex h-11 w-11 items-center justify-center text-[#141414] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-black/10 bg-[#D84B39] px-6 pb-6 pt-3 space-y-3 text-[16px] font-medium text-[#141414]">
            <button
              type="button"
              onClick={() => navigateTo('about')}
              className="block w-full py-2 text-left hover:underline cursor-pointer"
            >
              {navCopy.about}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('contact')}
              className="block w-full py-2 text-left hover:underline cursor-pointer"
            >
              {navCopy.contact}
            </button>
            <div className="flex items-center gap-3 pt-2 border-t border-black/10">
              <Globe className="h-4 w-4" />
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 text-sm cursor-pointer ${
                  lang === 'en' ? 'font-bold underline' : ''
                }`}
              >
                English
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => setLang('it')}
                className={`px-2 py-1 text-sm cursor-pointer ${
                  lang === 'it' ? 'font-bold underline' : ''
                }`}
              >
                Italiano
              </button>
            </div>
          </div>
        )}
      </header>

      {/* PAGE: HOME */}
      {page === 'home' && (
        <main className="flex-1 bg-[#D84B39]">
          {/* Hero Section */}
          <section className="mx-auto max-w-[1220px] px-6 pt-4 md:pt-8 pb-6">
            <h1 className="mx-auto max-w-[1080px] text-center text-[clamp(2.1rem,4.75vw,4.15rem)] font-bold leading-[1.08] tracking-tight text-[#FBEE78] [text-wrap:balance]">
              {homeCopy.heroTitle}
            </h1>

            <div className="mx-auto mt-8 md:mt-10 max-w-[820px]">
              <img
                src={heroPortrait}
                alt="Rosaria Scialpi portrait with Premio Troccoli Magna Graecia, Premio Città delle Tagghjate 2026, and Premio Saffo awards"
                className="w-full h-auto mx-auto block select-none"
              />
            </div>

            <div className="mx-auto mt-10 md:mt-14 max-w-[880px] space-y-5 text-[14.5px] md:text-[15.5px] leading-[1.65] font-medium text-[#FBEE78]">
              <p className="font-bold text-[16px] md:text-[17px]">
                {homeCopy.introGreeting}
              </p>
              <p>{homeCopy.intro1}</p>
              <p>{homeCopy.intro2}</p>
            </div>
          </section>

          {/* Wavy Marquee Divider 1: About me */}
          <WavyMarquee
            text={homeCopy.marqueeAbout}
            onClick={() => navigateTo('about')}
            ariaLabel={navCopy.about}
          />

          {/* Previous Works Showcase */}
          <section className="mx-auto max-w-[1160px] px-6 pt-8 md:pt-12 pb-12 md:pb-16">
            <h2 className="mx-auto max-w-fit text-center text-[clamp(1.95rem,4vw,3.4rem)] font-bold uppercase leading-[1.08] tracking-tight text-[#FBEE78] mb-10 md:mb-12 [text-wrap:balance] transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.02] cursor-default select-none">
              {homeCopy.worksHeadingLine1}
              <br />
              {homeCopy.worksHeadingLine2}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 lg:gap-5">
              {WORK_CATEGORIES.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBEE78]"
                >
                  <div className="w-full aspect-[3/2] overflow-hidden bg-black/15">
                    <img
                      src={item.image}
                      alt={item.imageAlt[lang]}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-5 w-full bg-[#FBEE78] px-4 lg:px-5 py-5 min-h-[76px] flex items-center transition-all duration-200 group-hover:bg-[#FFF9A8] group-hover:shadow-[0_0_26px_rgba(251,238,120,0.85)] group-hover:-translate-y-0.5">
                    <span className="text-[14px] lg:text-[15px] font-semibold text-[#D84B39] underline underline-offset-4 leading-snug transition-colors duration-200 group-hover:text-[#B92E1C]">
                      {item.label[lang]}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* Wavy Marquee Divider 2: Let's stay in touch! */}
          <WavyMarquee
            text={homeCopy.marqueeTouch}
            onClick={() => navigateTo('contact')}
            ariaLabel={navCopy.contact}
          />

          {/* Bottom Contact Callout with Arch Portrait */}
          <section className="mx-auto max-w-[1160px] px-6 pt-6 md:pt-10 pb-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
              <div className="lg:col-span-7 pb-6 lg:pb-24">
                <h2 className="text-[clamp(1.75rem,3vw,2.65rem)] font-bold uppercase leading-[1.12] tracking-tight text-[#FBEE78]">
                  {homeCopy.gotInMind}{' '}
                  <span aria-hidden="true" className="inline-block align-middle">
                    🧐
                  </span>
                </h2>
                <p className="mt-2.5 text-[16px] md:text-[18px] text-[#FBEE78] font-medium">
                  {homeCopy.feelFree}{' '}
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="underline underline-offset-4 hover:opacity-85 cursor-pointer"
                  >
                    {SITE_CONTENT.email}
                  </button>
                </p>
                {copiedEmail && (
                  <p className="mt-2 text-xs font-semibold text-[#FBEE78]">
                    {homeCopy.copied}
                  </p>
                )}
              </div>

              <div className="lg:col-span-5 flex justify-center lg:justify-end self-end">
                <img
                  src={contactPortrait}
                  alt="Rosaria Scialpi black and white portrait"
                  className="w-[290px] sm:w-[350px] lg:w-[400px] h-auto block object-contain object-bottom select-none"
                />
              </div>
            </div>
          </section>
        </main>
      )}

      {/* PAGE: ABOUT ROSARIA */}
      {page === 'about' && (
        <main className="flex-1 about-gradient-bg flex items-center">
          <section className="mx-auto max-w-[1160px] w-full px-6 py-14 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-7">
                <h1 className="text-[clamp(2.35rem,4.5vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-[#FBEE78]">
                  {aboutCopy.title}
                </h1>
                <p className="mt-2 mb-8 text-[16px] md:text-[17px] font-semibold text-[#FBEE78]">
                  {aboutCopy.subtitle}
                </p>

                <div className="space-y-5 text-[15px] md:text-[16px] leading-[1.68] text-white font-normal">
                  {aboutCopy.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>
                      {para.parts.map((part, i) =>
                        typeof part === 'string' ? (
                          <span key={i}>{part}</span>
                        ) : (
                          <em key={i} className="italic">
                            {part.text}
                          </em>
                        )
                      )}
                    </p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] lg:w-[410px] lg:h-[410px] rounded-full overflow-hidden">
                  <img
                    src={aboutPortrait}
                    alt="Rosaria Scialpi"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* PAGE: CONTACT ME */}
      {page === 'contact' && (
        <main className="flex-1 contact-mesh-bg flex items-center">
          <section className="mx-auto max-w-[1160px] w-full px-6 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6">
                <h1 className="text-[#141414] tracking-tight">
                  <span className="block text-[clamp(1.55rem,2.5vw,2.15rem)] font-semibold leading-[1.15]">
                    {contactCopy.headlineTop}
                  </span>
                  <span className="block text-[clamp(2.5rem,4.4vw,4.1rem)] font-extrabold leading-[1.04] mt-1">
                    {contactCopy.headlineBold}
                  </span>
                </h1>
                <p className="mt-4 text-[17px] md:text-[18px] font-medium text-[#141414] leading-relaxed">
                  {contactCopy.subtitle}
                </p>
              </div>

              <div className="lg:col-span-6">
                {formSubmitted ? (
                  <div className="bg-white/80 backdrop-blur-sm p-8 border border-[#141414]/15 space-y-4">
                    <h2 className="text-2xl font-bold text-[#141414]">
                      {contactCopy.sentTitle}
                    </h2>
                    <p className="text-[15px] leading-relaxed text-[#141414]/85">
                      {contactCopy.sentBody}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <a
                        href={mailtoHref}
                        className="inline-block rounded-full bg-[#D84B39] px-6 py-2.5 text-sm font-semibold text-[#FBEE78] hover:brightness-95 transition-all"
                      >
                        {contactCopy.openMailClient}
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setFormSubmitted(false);
                          setFullName('');
                          setSenderEmail('');
                          setMessage('');
                        }}
                        className="text-sm font-medium text-[#141414] underline underline-offset-4 cursor-pointer"
                      >
                        {contactCopy.sendAnother}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-6" noValidate>
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[15px] text-[#141414] mb-1"
                      >
                        {contactCopy.nameLabel}{' '}
                        <span className="text-xs opacity-75">{contactCopy.requiredTag}</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-transparent border-b border-[#141414]/80 py-2 text-[15px] text-[#141414] focus:border-[#141414] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[15px] text-[#141414] mb-1"
                      >
                        {contactCopy.emailLabel}{' '}
                        <span className="text-xs opacity-75">{contactCopy.requiredTag}</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        className="w-full bg-transparent border-b border-[#141414]/80 py-2 text-[15px] text-[#141414] focus:border-[#141414] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[15px] text-[#141414] mb-1"
                      >
                        {contactCopy.messageLabel}{' '}
                        <span className="text-xs opacity-75">{contactCopy.requiredTag}</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-transparent border-b border-[#141414]/80 py-2 text-[15px] text-[#141414] focus:border-[#141414] focus:outline-none resize-y"
                      />
                    </div>

                    {formError && (
                      <div className="space-y-2">
                        <p className="text-sm font-semibold text-[#8A1407]">{formError}</p>
                        {sendFailedFallback && (
                          <a
                            href={mailtoHref}
                            className="inline-block text-sm font-semibold text-[#141414] underline underline-offset-4"
                          >
                            {contactCopy.openMailClient}
                          </a>
                        )}
                      </div>
                    )}

                    <div className="pt-2 flex justify-center">
                      <button
                        type="submit"
                        disabled={isSending}
                        className="rounded-full border border-[#D84B39] px-12 py-3 text-[15px] font-medium text-[#D84B39] hover:bg-[#D84B39] hover:text-[#FBEE78] disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        {isSending ? contactCopy.sending : contactCopy.submit}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>
      )}
    </div>
  );
}
