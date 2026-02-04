import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import logo from "figma:asset/28de37ccc511df5dec0874de3dc76b88561645f8.png";
import whitelogo from "figma:asset/f5838e6224402d626966034506652d2ea68dcfe7.png";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  
  // Transform scroll values
  const headerBg = useTransform(
    scrollY,
    [0, 100],
    ["rgba(250, 248, 245, 0)", "rgba(227, 6, 19, 0.95)"]
  );
  
  const logoOpacity = useTransform(scrollY, [0, 100], [1, 0]);
  const whiteLogoOpacity = useTransform(scrollY, [0, 100], [0, 1]);
  const textColor = useTransform(scrollY, [0, 100], ["#1a1a1a", "#ffffff"]);
  const borderOpacity = useTransform(scrollY, [0, 100], [0.08, 0.2]);

  const menuItems = [
    { label: "Home", value: "home" },
    { label: "About", value: "about" },
    { label: "Our Impact", value: "impact" },
    { label: "How You Can Help", value: "involved" },
    { label: "Gallery", value: "gallery" },
    { label: "Contact", value: "contact" },
  ];

  return (
    <motion.header 
      style={{ 
        backgroundColor: headerBg,
        borderBottomColor: useTransform(borderOpacity, (o) => `rgba(255, 255, 255, ${o})`)
      }}
      className="backdrop-blur-md border-b sticky top-0 z-50 shadow-sm transition-all"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center py-5">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer relative"
            onClick={() => onNavigate("home")}
          >
            {/* Red logo - fades out on scroll */}
            <motion.img 
              src={logo} 
              alt="PDKODM Foundation" 
              className="h-12 md:h-14 absolute inset-0" 
              style={{ opacity: logoOpacity }}
            />
            {/* White logo - fades in on scroll */}
            <motion.img 
              src={whitelogo} 
              alt="PDKODM Foundation" 
              className="h-12 md:h-14" 
              style={{ opacity: whiteLogoOpacity }}
            />
          </motion.div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <motion.button
                key={item.value}
                whileHover={{ y: -2 }}
                onClick={() => onNavigate(item.value)}
                style={{ color: textColor }}
                className={`transition-colors hover:opacity-80 ${
                  currentPage === item.value ? "font-medium" : ""
                }`}
              >
                {item.label}
              </motion.button>
            ))}
          </nav>

          {/* Donate Button */}
          <div className="hidden md:block">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => onNavigate("donate")}
                className="bg-white text-primary hover:bg-white/90 rounded-full px-6"
              >
                Donate
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: textColor }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden border-t border-white/20"
            >
              <nav className="flex flex-col gap-4 py-6">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item.value}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => {
                      onNavigate(item.value);
                      setMobileMenuOpen(false);
                    }}
                    className={`text-left py-2 transition-colors text-white hover:opacity-80 ${
                      currentPage === item.value ? "font-medium" : ""
                    }`}
                  >
                    {item.label}
                  </motion.button>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: menuItems.length * 0.05 }}
                >
                  <Button
                    onClick={() => {
                      onNavigate("donate");
                      setMobileMenuOpen(false);
                    }}
                    className="bg-white text-primary hover:bg-white/90 w-full rounded-full"
                  >
                    Donate
                  </Button>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
