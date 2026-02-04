import { motion } from "motion/react";
import { Heart, GraduationCap, Users, ArrowRight, HandHeart, Home, Cake, Backpack } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import logo from "figma:asset/f5838e6224402d626966034506652d2ea68dcfe7.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "./ui/carousel";
import { useEffect, useState } from "react";
import heroImage1 from "figma:asset/bcf393b3cd2dc3423fcbc7226e3eab7e7cfa3a65.png";
import heroImage2 from "figma:asset/7c3c8da9adf09681e552b485fe60bcd3a77ddcc9.png";
import heroImage3 from "figma:asset/8494631e226ca3c185ae182594c52b2df3ec5941.png";
import communityOutreachImage from "figma:asset/49a642527b391793a9e2b93b2e5bb92e566b6aa3.png";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [api, setApi] = useState<any>();
  
  const heroImages = [
    { src: heroImage1, alt: "Healthcare outreach program" },
    { src: heroImage2, alt: "Youth empowerment training" },
    { src: heroImage3, alt: "Community support program" },
    { src: "https://1drv.ms/i/c/a197da19d37297df/IQRiLLa3r5_tTYBdE9vXMdP3AVHBsHWH_JkLSr3rc88szRM?width=6720&height=4480", alt: "Community engagement" },
    { src: "https://1drv.ms/i/c/a197da19d37297df/IQRMA9_scW8pRr3vzfsFNEDtAU1XuSfrHn_ntQ67_yVZn9E?width=4104&height=2736", alt: "Widows project" },
    { src: "https://1drv.ms/i/c/a197da19d37297df/IQSdCPJGQFjZSZ6VR0668K9oATMYPoeh_QtPt45vAUc4BsE?width=5472&height=3648", alt: "Startup capital" },
    { src: "https://1drv.ms/i/c/a197da19d37297df/IQQCPpEh_w9wQb0Y5c_-WuDwAUk6Q4Muu3jY2-5wV3Twekg?width=5472&height=3648", alt: "Community outreach" },
    { src: "https://1drv.ms/i/c/a197da19d37297df/IQTC_MMs9_0_RImZPonsKDxNAc6BneeVhAifAFUNnCFvtUk?width=5472&height=3648", alt: "Community support" },
    { src: communityOutreachImage, alt: "Medical outreach" },
  ];

  // Auto-play carousel
  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [api]);

  const projects = [
    {
      category: "EDUCATION",
      title: "Scholarship Programs",
      description: "Supporting brilliant but needy students with educational opportunities",
      image: "https://1drv.ms/i/c/a197da19d37297df/IQTOa1v3LwEeT44jP26g3cJfAcn0S1LRd2FzUAGVjlVaBKY?width=6594&height=3679",
      icon: GraduationCap,
    },
    {
      category: "COMMUNITY SUPPORT",
      title: "Rent Project",
      description: "Moving families from kiosks to secure block houses",
      image: communityOutreachImage,
      icon: Home,
    },
    {
      category: "BRINGING JOY",
      title: "Birthday Project",
      description: "Celebrating with those who've never had a birthday party",
      image: "https://1drv.ms/i/c/a197da19d37297df/IQTC_MMs9_0_RImZPonsKDxNAc6BneeVhAifAFUNnCFvtUk?width=5472&height=3648",
      icon: Cake,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
      {/* Hero Section */}
      <section className="relative bg-primary min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden text-center">
        {/* Background Carousel */}
        <div className="absolute inset-0">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
            className="h-full w-full"
          >
            <CarouselContent className="h-full">
              {heroImages.map((image, index) => (
                <CarouselItem key={index} className="h-full">
                  <div className="relative h-full w-full">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {/* Centered Content */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 lg:px-12 flex flex-col items-center justify-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src={logo}
            alt="PDKODM Foundation"
            className="h-20 mb-8 brightness-0 invert drop-shadow-lg"
          />

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[2.5rem] md:text-[3.5rem] lg:text-[4.5rem] leading-[1.1] tracking-tight text-white font-semibold mb-6"
          >
            Making a Difference,
            <br />
            One Life at a Time
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-[1.25rem] text-white/95 mb-10 max-w-2xl leading-relaxed"
          >
            Empowering individuals and communities through compassionate outreach,
            education, and sustainable development.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => onNavigate("donate")}
                size="lg"
                className="bg-white text-primary hover:bg-white/90 rounded-full px-8 h-14 text-[1.125rem] shadow-xl"
              >
                Donate Now
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => onNavigate("impact")}
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/20 rounded-full px-8 h-14 text-[1.125rem]"
              >
                Our Impact
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Mission - Replacing Stats */}
      <section className="bg-white py-20 relative overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="blue-accent-dot"></span>
              <p className="text-primary text-sm tracking-wider">OUR MISSION</p>
              <span className="blue-accent-dot"></span>
            </div>
            <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight mb-8 animate-fade-in-up">
              Building Hope, Creating Change
            </h2>
            <p className="text-[1.25rem] text-muted-foreground leading-relaxed mb-12">
              At PDKODM Foundation, we believe in the power of community and compassion. 
              Through our targeted programs in education, healthcare, and community development, 
              we're creating lasting change across Ghana — one project, one person, one community at a time.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
          >
            {[
              {
                icon: Heart,
                title: "Compassion-Driven",
                description: "Every action is rooted in genuine care for the communities we serve",
                color: "primary",
              },
              {
                icon: Users,
                title: "Community-Focused",
                description: "We work with communities, not just for them, ensuring sustainable impact",
                color: "secondary",
              },
              {
                icon: HandHeart,
                title: "Transparent & Accountable",
                description: "Every contribution is used responsibly to maximize community benefit",
                color: "primary",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="text-center p-8 rounded-2xl bg-background"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${
                    index % 2 === 0 ? "bg-primary/10" : "bg-secondary/10"
                  } mb-6`}
                >
                  <value.icon
                    className={`w-10 h-10 ${
                      index % 2 === 0 ? "text-primary" : "text-secondary"
                    }`}
                  />
                </motion.div>
                <h3 className="text-[1.5rem] mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="bg-background py-24 relative overflow-hidden">
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="blue-accent-line"></span>
              <p className="text-primary text-sm tracking-wider">OUR PROJECTS</p>
            </div>
            <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight mb-6">
              Creating Impact
              <br />
              Through Action
            </h2>
            <p className="text-muted-foreground text-[1.125rem] max-w-3xl">
              Discover some of the transformative projects we've completed to support communities across Ghana
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
                onClick={() => onNavigate("impact")}
              >
                <div className="relative aspect-square rounded-full overflow-hidden mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-8 left-0 right-0 flex justify-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1 }}
                        className="w-12 h-12 rounded-full bg-white flex items-center justify-center"
                      >
                        <project.icon className="w-6 h-6 text-primary" />
                      </motion.div>
                    </div>
                  </div>
                </div>
                <p className="text-primary text-sm tracking-wider mb-3">
                  {project.category}
                </p>
                <h3 className="text-[1.5rem] leading-tight group-hover:text-primary transition-colors mb-3">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <motion.button
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="inline-flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Learn more <ArrowRight size={16} />
                </motion.button>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Button
              onClick={() => onNavigate("impact")}
              size="lg"
              className="bg-primary hover:bg-primary/90 rounded-full px-10"
            >
              See All Projects
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-white py-24 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="max-w-[900px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-primary text-[6rem] leading-none mb-6"
            >
              "
            </motion.div>
            <blockquote className="text-[1.75rem] md:text-[2.25rem] leading-snug mb-8">
              We didn't have much. But we had a stove, a pot, and the will to make sure our neighbors felt seen, not forgotten. Feeding people wasn't just about food — it was about giving back their dignity.
            </blockquote>
            <cite className="not-italic text-muted-foreground text-[1.125rem]">
              — Amina, Community Leader
            </cite>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-primary via-primary to-secondary py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center text-white relative">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[2.5rem] md:text-[4rem] leading-tight mb-8"
          >
            Join Us in Making a Difference
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[1.25rem] opacity-95 mb-10 max-w-2xl mx-auto"
          >
            Every act of giving changes a life. Your support enables us to continue our mission of bringing hope and transformation to communities across Ghana.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={() => onNavigate("donate")}
              size="lg"
              className="bg-white text-secondary hover:bg-white/90 rounded-full px-10 h-16 text-[1.25rem]"
            >
              Support the Mission
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
