"use client";

import { useState, useEffect } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("fr");
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const heroHeight = window.innerHeight * 0.4;

      if (scrollPosition === 0) {
        setIsHeaderVisible(true);
      } else if (scrollPosition > heroHeight) {
        if (scrollPosition > lastScrollY) {
          setIsHeaderVisible(false);
        } else {
          setIsHeaderVisible(true);
        }
      } else {
        setIsHeaderVisible(true);
      }

      setLastScrollY(scrollPosition);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { label: "Groupe", href: "#groupe", dataId: "68" },
    { label: "Métiers", href: "#metiers", dataId: "70" },
    { label: "Réalisations", href: "#realisations", dataId: "72" },
    { label: "Médias", href: "#medias", dataId: "74" },
    { label: "Carrière", href: "#carriere", dataId: "76" },
  ];

  const languages = [
    { code: "fr", href: "/", label: "Fr" },
    { code: "en", href: "/en", label: "En" },
    { code: "ar", href: "/ar", label: "Ar" },
  ];

  const [activeHash, setActiveHash] = useState<string>("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setActiveHash(window.location.hash || "");
      const onHashChange = () => setActiveHash(window.location.hash || "");
      window.addEventListener("hashchange", onHashChange);
      return () => window.removeEventListener("hashchange", onHashChange);
    }
  }, []);

  return (
    <header
      id="header"
      className={`fixed px-6 md:px-8 lg:px-12.5 py-5 w-full z-50 transition-all duration-300  flex items-center  ${
        isHeaderVisible
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0"
      }`}
      style={{
        translate: "none",
        rotate: "none",
        scale: "none",
        transform: "translate(0px, 0px)",
        top: "0px",
      }}
    >
      {/* Logo */}
      <a href="/" className="header__logo text-[0] w-[max(80px,min(10rem,100px))]">
        <svg width="100%" viewBox="0 0 100 100.001" className="h-auto w-full">
          <path fill="#333439" d="M0 0h100v100.001H0z"></path>
          <path
            d="M57.698 43.016 41.871 65.231h31.653L57.697 43.016Z"
            fill="#ffa900"
          ></path>
          <path
            d="M85.562 68.791 80.33 85.05h-.066l-4.043-11.888h-8.8v19.271h4.867v-16.59h.067l5.794 16.59h4.007l5.8-16.754h.066v16.754h4.868V68.791ZM41.087 92.251a8.7 8.7 0 0 1-3.411.712 12.126 12.126 0 0 1-4.884-.943 10.5 10.5 0 0 1-3.659-2.6 11.513 11.513 0 0 1-2.284-3.892 14.249 14.249 0 0 1-.795-4.818 14.734 14.734 0 0 1 .795-4.916 11.813 11.813 0 0 1 2.284-3.957 10.445 10.445 0 0 1 3.659-2.649 11.946 11.946 0 0 1 4.884-.961 11.5 11.5 0 0 1 3.527.546 10.028 10.028 0 0 1 3.08 1.606 8.794 8.794 0 0 1 2.267 2.616 8.811 8.811 0 0 1 1.093 3.576h-4.966a4.987 4.987 0 0 0-1.788-2.98 5.205 5.205 0 0 0-3.213-.993 6.064 6.064 0 0 0-2.98.679 5.63 5.63 0 0 0-1.986 1.82 8 8 0 0 0-1.11 2.6 12.921 12.921 0 0 0-.348 3.012 12.026 12.026 0 0 0 .348 2.9 7.822 7.822 0 0 0 1.11 2.534 5.683 5.683 0 0 0 1.986 1.8 6.074 6.074 0 0 0 2.98.679 5.643 5.643 0 0 0 3.99-1.309 5.68 5.68 0 0 0 1.64-3.791h-5.232v-3.874h9.934v12.781h-3.312l-.529-2.682a7.786 7.786 0 0 1-3.08 2.504Z"
            fill="#fff"
          ></path>
          <path
            d="M12.587 86.606a3.764 3.764 0 0 0 1.143 1.341 4.933 4.933 0 0 0 1.672.761 7.875 7.875 0 0 0 1.986.249 10.406 10.406 0 0 0 1.49-.116 5.182 5.182 0 0 0 1.49-.447 3.243 3.243 0 0 0 1.159-.911 2.28 2.28 0 0 0 .463-1.474 2.073 2.073 0 0 0-.611-1.556 4.878 4.878 0 0 0-1.606-.993 15.867 15.867 0 0 0-2.252-.695c-.839-.2-1.689-.419-2.55-.663a22.54 22.54 0 0 1-2.583-.811 8.89 8.89 0 0 1-2.252-1.241 5.862 5.862 0 0 1-1.606-1.905 5.786 5.786 0 0 1-.611-2.765 6.194 6.194 0 0 1 .777-3.163 7.075 7.075 0 0 1 2.037-2.235 8.912 8.912 0 0 1 2.847-1.324 12.169 12.169 0 0 1 3.179-.43 14.985 14.985 0 0 1 3.559.414 8.9 8.9 0 0 1 3.031 1.34 6.814 6.814 0 0 1 2.1 2.369 7.277 7.277 0 0 1 .777 3.492h-5.032a4.187 4.187 0 0 0-.448-1.754 2.922 2.922 0 0 0-1.01-1.093 4.275 4.275 0 0 0-1.44-.563 8.9 8.9 0 0 0-1.772-.166 6.035 6.035 0 0 0-1.257.134 3.315 3.315 0 0 0-1.143.463 2.871 2.871 0 0 0-.845.827 2.224 2.224 0 0 0-.331 1.259 2.108 2.108 0 0 0 .265 1.125 2.36 2.36 0 0 0 1.043.795 13.234 13.234 0 0 0 2.152.729q1.374.363 3.593.927.662.133 1.838.479a8.811 8.811 0 0 1 2.334 1.111 7.049 7.049 0 0 1 2 2.036 5.789 5.789 0 0 1 .845 3.262 7.228 7.228 0 0 1-.629 3.012 6.549 6.549 0 0 1-1.87 2.4 9.006 9.006 0 0 1-3.08 1.573 14.533 14.533 0 0 1-4.255.563 14.985 14.985 0 0 1-3.792-.48 9.514 9.514 0 0 1-3.244-1.506 7.423 7.423 0 0 1-2.235-2.617 7.781 7.781 0 0 1-.795-3.775h5.032a4.34 4.34 0 0 0 .437 2.022Z"
            fill="#fff"
          ></path>
          <path
            d="M74.734 68.791h-33.48a10.017 10.017 0 0 1 3.033 1.589 8.794 8.794 0 0 1 2.267 2.616c.031.053.054.112.083.166h8.462v19.271h5.2V73.162h15.924Z"
            fill="#ffa900"
          ></path>
        </svg>
      </a>

      {/* Navigation */}
      <ul id="headerNav" className="header__nav hidden lg:flex items-center space-x-10.5 lg:space-x-12.5 text-white ml-12.5" >
        {navItems.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              data-id={item.dataId}
              onClick={() => setActiveHash(item.href)}
              className={`text-base font-normal text-[18px] relative inline-block transition-colors cursor-pointer ${
                activeHash === item.href ? "text-[#ffa900] active" : "text-white hover:text-[#ffa900]"
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Right Side: Language, Social, Contact */}
      <div className="header__others flex items-center space-x-4 lg:space-x-6 ml-auto">
        {/* Language Switcher */}
        <ul id="lang__switcher" className="hidden md:flex items-center text-sm text-white">
          {languages.map((lang, index) => (
            <li key={lang.code} className="flex items-center">
              <a
                href={lang.href}
                className={`transition-colors text-[16px] ${
                  currentLang === lang.code
                    ? "text-[#ffa900] font-normal"
                    : "text-white font-normal"
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentLang(lang.code);
                }}
                data-transition-prevent="self"
              >
                {lang.label}
              </a>
              {index < languages.length - 1 && (
                <span className="text-white px-1">-</span>
              )}
            </li>
          ))}
        </ul>

        {/* Separator */}
        <div className=" text-white text-[16px]"> | </div>

        {/* Social Media Icons */}
        <ul className="header__rs hidden md:flex items-center space-x-2.5 mr-8">
          <li>
            <a
              href="https://www.instagram.com/sgtm_officiel/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-7.5 h-7.5 rounded-full  flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <svg fill="none" viewBox="0 0 30 29.945" className="text-white">
                <g fill="#FFFFFF">
                  <path d="M14.973 12.581a2.392 2.392 0 1 0 2.392 2.391 2.391 2.391 0 0 0-2.392-2.391Z"></path>
                  <path d="M20.565 10.741a2.37 2.37 0 0 0-1.362-1.361 3.932 3.932 0 0 0-1.332-.247c-.756-.035-.983-.042-2.9-.042s-2.142.007-2.9.042a3.945 3.945 0 0 0-1.332.247 2.367 2.367 0 0 0-1.361 1.361 3.933 3.933 0 0 0-.247 1.332c-.035.757-.042.984-.042 2.9s.007 2.143.042 2.9a3.921 3.921 0 0 0 .247 1.332 2.375 2.375 0 0 0 1.361 1.362 3.986 3.986 0 0 0 1.332.247c.757.035.984.042 2.9.042s2.143-.007 2.9-.042a3.973 3.973 0 0 0 1.332-.247 2.378 2.378 0 0 0 1.362-1.362 3.964 3.964 0 0 0 .247-1.332c.034-.756.042-.983.042-2.9s-.008-2.142-.042-2.9a3.975 3.975 0 0 0-.247-1.332Zm-5.593 7.915a3.684 3.684 0 1 1 3.684-3.684 3.684 3.684 0 0 1-3.683 3.684Zm3.83-6.652a.861.861 0 1 1 .861-.861.861.861 0 0 1-.861.863Z"></path>
                  <path d="M14.973 0a14.972 14.972 0 1 0 14.972 14.972A14.972 14.972 0 0 0 14.973 0Zm7.131 17.93a5.283 5.283 0 0 1-.333 1.742 3.676 3.676 0 0 1-2.1 2.1 5.246 5.246 0 0 1-1.742.333c-.765.035-1.009.044-2.958.044s-2.193-.009-2.958-.044a5.239 5.239 0 0 1-1.741-.333 3.667 3.667 0 0 1-2.1-2.1 5.256 5.256 0 0 1-.334-1.742c-.035-.765-.043-1.009-.043-2.958s.008-2.192.043-2.957a5.25 5.25 0 0 1 .334-1.742 3.662 3.662 0 0 1 2.1-2.1 5.274 5.274 0 0 1 1.741-.334c.765-.035 1.01-.043 2.958-.043s2.193.008 2.958.043a5.281 5.281 0 0 1 1.742.334 3.671 3.671 0 0 1 2.1 2.1 5.277 5.277 0 0 1 .333 1.742c.035.765.043 1.009.043 2.957s-.009 2.193-.044 2.958Z"></path>
                </g>
              </svg>
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/company/sgtm-officiel/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-7.5 h-7.5 rounded-full bg-[#333439] flex items-center justify-center hover:opacity-80 transition-opacity"
            >
              <svg  fill="none" viewBox="0 0 30 29.944" className="text-white">
                <path
                  d="M14.972 0a14.972 14.972 0 1 0 14.972 14.972A14.972 14.972 0 0 0 14.972 0Zm-3.664 21.177H8.275v-9.756h3.033ZM9.772 10.224a1.519 1.519 0 1 1 1.635-1.516 1.511 1.511 0 0 1-1.635 1.516ZM22.38 21.177h-3.033V15.77c0-1.257-.439-2.114-1.536-2.114a1.665 1.665 0 0 0-1.556 1.137 2.183 2.183 0 0 0-.1.758v5.626h-3.032v-6.643c0-1.217-.04-2.235-.08-3.113h2.633l.14 1.357h.06a3.5 3.5 0 0 1 3.013-1.576c2 0 3.491 1.336 3.491 4.209Z"
                  fill="#ffffff"
                ></path>
              </svg>
            </a>
          </li>
        </ul>

        {/* Contact Button */}
        <a
          href="/contact/"
          className="button__outline btn is__HiddenInPhone hidden md:block border border-[#ffa900] text-white bg-transparent px-9 py-4 rounded-full hover:bg-[#ffa900] hover:text-white transition-all font-normal text-xs tracking-wider uppercase"
        >
          Contactez-nous
        </a>
      </div>

      {/* Mobile Menu Trigger */}
      <div
        className="menu__trigger lg:hidden cursor-pointer flex flex-col gap-1.5"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <span className={`block w-6 h-0.5 bg-white transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
        <span className={`block w-6 h-0.5 bg-white transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></span>
        <span className={`block w-6 h-0.5 bg-white transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 mt-0 pb-4 border-t border-white/30 bg-[#333439]">
          <ul className="flex flex-col space-y-3 pt-4 px-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  data-id={item.dataId}
                  onClick={() => {
                    setIsMenuOpen(false);
                    setActiveHash(item.href);
                  }}
                  className={`text-white hover:text-[#ffa900] transition-colors font-normal cursor-pointer relative inline-block ${
                    activeHash === item.href ? "text-[#ffa900] active" : ""
                  }`}
                >
                  {item.label}
                  <span className="nav-dot" aria-hidden="true"></span>
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex items-center space-x-2 pt-4 px-6">
            {languages.map((lang, index) => (
              <li key={lang.code} className="flex items-center">
                <a
                  href={lang.href}
                  className={`px-3 py-1 text-sm font-normal rounded transition-colors ${
                    currentLang === lang.code
                      ? "text-[#ffa900]"
                      : "text-white"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentLang(lang.code);
                  }}
                  data-transition-prevent="self"
                >
                  {lang.label}
                </a>
                {index < languages.length - 1 && (
                  <span className="text-white px-1">-</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
