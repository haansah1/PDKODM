import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";
import logo from "figma:asset/f5838e6224402d626966034506652d2ea68dcfe7.png";

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div className="md:col-span-2">
            <img src={logo} alt="PDKODM Foundation" className="h-16 mb-6 brightness-0 invert" />
            <p className="text-white/80 text-[1.125rem] leading-relaxed max-w-md">
              Building communities and transforming lives through compassionate outreach, education, and sustainable development across Ghana.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6">Quick Links</h4>
            <nav className="flex flex-col gap-3">
              {["Home", "About", "Our Impact", "How You Can Help", "Gallery", "Donate", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    const pageMap: Record<string, string> = {
                      "Home": "home",
                      "About": "about",
                      "Our Impact": "impact",
                      "How You Can Help": "involved",
                      "Gallery": "gallery",
                      "Donate": "donate",
                      "Contact": "contact"
                    };
                    onNavigate(pageMap[item] || item.toLowerCase());
                  }}
                  className="text-left text-white/80 hover:text-white transition-colors"
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-6">Contact</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3 text-white/80">
                <Mail size={18} className="mt-1 flex-shrink-0" />
                <span>info@pdkodmfoundation.org</span>
              </div>
              <div className="flex items-start gap-3 text-white/80">
                <Phone size={18} className="mt-1 flex-shrink-0" />
                <span>+233 (0)xxx xxx xxx</span>
              </div>
              <div className="flex items-start gap-3 text-white/80">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>Accra, Ghana</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-6">
            <button className="hover:text-primary transition-colors">
              <Facebook size={24} />
            </button>
            <button className="hover:text-primary transition-colors">
              <Twitter size={24} />
            </button>
            <button className="hover:text-primary transition-colors">
              <Instagram size={24} />
            </button>
          </div>

          <div className="text-center md:text-right">
            <p className="text-white/80">
              © 2025 PDKODM Foundation. All rights reserved.
            </p>
            <p className="mt-2 italic text-white/60">
              "Together, we make hope possible."
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}