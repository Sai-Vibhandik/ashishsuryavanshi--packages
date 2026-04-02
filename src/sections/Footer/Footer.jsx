import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import FooterLogo from "../../assets/Footer/Divine_Logo.webp";
import { Link } from "react-router-dom";

const Footer = ({ aboutRef, therapyRef, storyRef, exploreRef }) => {
  const socialLinks = [
    {
      icon: Facebook,
      url: "https://www.facebook.com/healwithdivinetouch",
      label: "Facebook",
    },
    {
      icon: Instagram,
      url: "https://www.instagram.com/divinetouchbyashish/",
      label: "Instagram",
    },
    {
      icon: Linkedin,
      url: "https://www.linkedin.com",
      label: "LinkedIn",
    },
    {
      icon: Youtube,
      url: "https://www.youtube.com/@divinetouchbyashish",
      label: "YouTube",
    },
  ];

  return (
    <footer className="bg-[#010080] w-full text-white font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-6 py-8 lg:py-12">
        {/* Main Content */}
        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Column 1 — Logo + Social */}
          <div className="flex flex-col items-center lg:items-start space-y-5 rounded-xl">
            <img
              src={FooterLogo}
              alt="Divine Touch Healing Center"
              className="h-25 w-auto object-contain rounded-xl"
            />

            <div className="flex items-center justify-between w-full mt-4 sm:justify-center sm:gap-4 lg:items-start lg:flex-col lg:items-center">
              <p className="text-sm tracking-widest text-center lg:text-left pl-1">
                FOLLOW US
              </p>

              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, url, label }, idx) => (
                  <a
                    key={idx}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-2 rounded-full bg-white/10 hover:bg-white hover:text-[#010080] transition"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop Contact */}
          <div className="hidden lg:flex flex-col w-[220px] mx-auto">
            <h4 className="text-[16px] font-semibold mb-3">CONTACT US</h4>

            <p className="text-[14px] text-white/80 mb-1">LOCATION</p>
            <p className="text-[12px] text-white/80 leading-relaxed">
              126, 2nd Floor, Star Plus Complex, Mukti Dham Road, Nashik Road,
              Nashik, MH, 422101
            </p>

            <p className="text-[14px] text-white/80 mt-5">PHONE NO.</p>
            <p className="text-[12px] text-white/80">+91 9930992271</p>

            <p className="text-[14px] text-white/80 mt-4">EMAIL</p>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=healwithdivinetouch@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] text-white/80 break-words"
            >
              healwithdivinetouch@gmail.com
            </a>
          </div>

          {/* Desktop Quick Links */}
          <div className="hidden lg:flex flex-col items-center">
            <h4 className="text-[16px] font-semibold mb-3">QUICK LINKS</h4>
            <ul className="space-y-4 text-[12px] text-white/80 text-left">
              <li
                onClick={() =>
                  aboutRef.current?.scrollIntoView({ behavior: "smooth" })
                }
                className="cursor-pointer hover:scale-102 hover:text-white"
              >
                About Us
              </li>
              <li
                onClick={() =>
                  therapyRef.current?.scrollIntoView({ behavior: "smooth" })
                }
                className="cursor-pointer hover:scale-102 hover:text-white"
              >
                Therapy Overview
              </li>
              <li
                onClick={() =>
                  storyRef.current?.scrollIntoView({ behavior: "smooth" })
                }
                className="cursor-pointer hover:scale-102 hover:text-white"
              >
                Patient Stories
              </li>
              <li
                onClick={() =>
                  exploreRef.current?.scrollIntoView({ behavior: "smooth" })
                }
                className="cursor-pointer hover:scale-102 hover:text-white"
              >
                Explore Packages
              </li>
              <li
                onClick={() =>
                  storyRef.current?.scrollIntoView({ behavior: "smooth" })
                }
                className="cursor-pointer hover:scale-102 hover:text-white"
              >
                Success Stories
              </li>
            </ul>
          </div>

          {/* Mobile Two Column Section (unchanged layout) */}
          <div className="grid grid-cols-[6fr_4fr] w-full gap-10 lg:hidden sm:justify-items-center">
            {/* Contact */}
            <div className="flex flex-col items-start text-left sm:pl-10">
              <h4 className="text-[16px] font-semibold mb-3 ">CONTACT US</h4>

              <p className="text-[14px] text-white/80 mb-1">LOCATION</p>
              <p className="text-[12px] text-white/80 w-[70%] sm:w-[60%]">
                126, 2nd Floor, Star Plus Complex, Mukti Dham Road, Nashik Road,
                Nashik, MH, 422101
              </p>

              <p className="text-[14px] text-white/80 mt-5">PHONE NO.</p>
              <p className="text-[12px] text-white/80 mb-3">+91 9930992271</p>

              <p className="text-[14px] text-white/80 mt-4">EMAIL</p>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=healwithdivinetouch@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] text-white/80 break-words"
              >
                healwithdivinetouch@gmail.com
              </a>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col items-start sm:items-center text-left sm:text-left">
              <h4 className="text-[16px] font-medium mb-3">QUICK LINKS</h4>

              <ul className="space-y-4 text-[12px] text-white/80">
                <li
                  onClick={() =>
                    aboutRef.current?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="cursor-pointer"
                >
                  About Us
                </li>
                <li
                  onClick={() =>
                    therapyRef.current?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="cursor-pointer hover:scale-102 hover:text-white"
                >
                  Therapy Overview
                </li>
                <li
                  onClick={() =>
                    storyRef.current?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="cursor-pointer hover:scale-102 hover:text-white"
                >
                  Patient Stories
                </li>
                <li
                  onClick={() =>
                    exploreRef.current?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="cursor-pointer hover:scale-102 hover:text-white"
                >
                  Explore Packages
                </li>
                <li
                  onClick={() =>
                    storyRef.current?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="cursor-pointer hover:scale-102 hover:text-white"
                >
                  Success Stories
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-8 mb-6 h-px w-full bg-white/20" />

        {/* Bottom Bar */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-2 text-sm text-white/60">
          <p> Copyright © 2026 Divine Touch Healing Center.</p>
          <p>All Rights Reserved.</p>

          <div className="flex w-full lg:w-auto justify-around lg:gap-6">
            <Link to="/packages/privacy-policy" className="hover:text-white transition">
              Privacy Policy
            </Link>

            <Link
              to="/packages/terms&conditions"
              className="hover:text-white transition"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
