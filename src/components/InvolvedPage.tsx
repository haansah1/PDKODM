import { motion } from "motion/react";
import { Heart, Package, Handshake, Wrench, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

interface InvolvedPageProps {
  onNavigate: (page: string) => void;
}

export function InvolvedPage({ onNavigate }: InvolvedPageProps) {
  const ways = [
    {
      icon: Heart,
      title: "Make a Donation",
      description: "Your financial support helps provide education, health services, and other benefits to our communities.",
      action: "Donate",
      color: "primary",
      link: "donate",
    },
    {
      icon: Package,
      title: "Donate Supplies",
      description: "Contribute school supplies, hygiene products, or other essentials that directly benefit our communities.",
      action: "Reach Out",
      color: "secondary",
      link: "contact",
    },
    {
      icon: Handshake,
      title: "Sponsorships & Partnerships",
      description: "Partner with us to create impactful initiatives that transform lives and strengthen communities.",
      action: "Partner With Us",
      color: "primary",
      link: "contact",
    },
    {
      icon: Wrench,
      title: "In-Kind Support",
      description: "Provide services such as transportation, media production, or social media management to reduce program costs and increase reach.",
      action: "Make an Impact",
      color: "secondary",
      link: "contact",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-background py-20 overflow-hidden relative">
        <div className="absolute top-10 right-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="blue-accent-dot"></span>
            <p className="text-primary text-sm tracking-wider">HOW YOU CAN HELP</p>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[3rem] md:text-[5rem] leading-tight max-w-4xl mb-8"
          >
            Be part of the change
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-[1.25rem] text-muted-foreground max-w-3xl leading-relaxed"
          >
            Join hands with us to make a difference. Whether you give, contribute supplies, partner with us, or provide services — your support changes lives and builds stronger communities across Ghana.
          </motion.p>
        </div>
      </section>

      {/* Ways to Help */}
      <section className="bg-white py-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-10"
          >
            {ways.map((way, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className={`group relative rounded-3xl p-10 ${
                  way.color === "primary"
                    ? "bg-gradient-to-br from-primary/5 to-primary/10 hover:from-primary/10 hover:to-primary/15"
                    : "bg-gradient-to-br from-secondary/5 to-secondary/10 hover:from-secondary/10 hover:to-secondary/15"
                } border-2 border-transparent hover:border-${way.color === "primary" ? "primary" : "secondary"}/20 transition-all`}
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl ${
                    way.color === "primary" ? "bg-primary/10" : "bg-secondary/10"
                  } mb-8`}
                >
                  <way.icon
                    className={`w-10 h-10 ${
                      way.color === "primary" ? "text-primary" : "text-secondary"
                    }`}
                  />
                </motion.div>

                <h2 className="text-[2rem] mb-6">{way.title}</h2>

                <p className="text-muted-foreground text-[1.125rem] leading-relaxed mb-8">
                  {way.description}
                </p>

                <Button
                  onClick={() => way.link && onNavigate(way.link)}
                  className={`rounded-full px-8 group-hover:px-10 transition-all ${
                    way.color === "primary"
                      ? "bg-primary hover:bg-primary/90"
                      : "bg-secondary hover:bg-secondary/90"
                  }`}
                >
                  {way.action}
                  <motion.div
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    className="inline-block ml-2"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight mb-6">
              Every contribution matters
            </h2>
            <p className="text-[1.25rem] text-white/90 max-w-3xl mx-auto mb-10 leading-relaxed">
              No matter how you choose to help, your support creates ripples of change that transform lives and strengthen communities.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={() => onNavigate("contact")}
                size="lg"
                className="bg-white text-primary hover:bg-white/90 rounded-full px-12 h-14 text-[1.125rem]"
              >
                Get Started Today
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Impact Story */}
      <section className="bg-background py-24">
        <div className="max-w-[900px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="text-primary text-[5rem] leading-none mb-8">"</div>
            <blockquote className="text-[1.75rem] md:text-[2.25rem] leading-snug mb-8">
              Working with PDKODM has been life-changing. Seeing the direct impact of our contributions in communities reminds me why giving back matters.
            </blockquote>
            <cite className="not-italic text-muted-foreground text-[1.125rem]">
              — Partner Organization
            </cite>
          </motion.div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="bg-white py-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight mb-6">
              Why partner with us?
            </h2>
            <p className="text-muted-foreground text-[1.125rem] max-w-3xl mx-auto">
              We're committed to transparency, impact, and building lasting relationships with our supporters.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                title: "Transparency",
                description: "Regular updates and clear communication about how your support creates impact.",
              },
              {
                title: "Community-Led",
                description: "Our projects are designed with and for the communities we serve.",
              },
              {
                title: "Sustainable Impact",
                description: "We focus on creating lasting change, not just temporary relief.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="text-center p-8 rounded-2xl bg-background"
              >
                <h3 className="text-[1.5rem] mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
