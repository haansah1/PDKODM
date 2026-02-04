import { motion } from "motion/react";
import { GraduationCap, Home, Cake, Backpack, Heart, HandHeart, DollarSign, Accessibility, Droplet } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState, useEffect } from "react";

export function ImpactPage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Preload images for faster loading
  const heroImages = [
    "https://1drv.ms/i/c/a197da19d37297df/IQRMA9_scW8pRr3vzfsFNEDtAU1XuSfrHn_ntQ67_yVZn9E?width=1200&height=800",
    "https://1drv.ms/i/c/a197da19d37297df/IQSdCPJGQFjZSZ6VR0668K9oATMYPoeh_QtPt45vAUc4BsE?width=1200&height=800",
    "https://1drv.ms/i/c/a197da19d37297df/IQQCPpEh_w9wQb0Y5c_-WuDwAUk6Q4Muu3jY2-5wV3Twekg?width=1200&height=800",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const completedProjects = [
    {
      icon: GraduationCap,
      title: "Scholarship Programs",
      description: "Supporting brilliant but needy students with educational scholarships to continue their academic journey and achieve their dreams.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800",
      color: "primary",
    },
    {
      icon: Home,
      title: "Rent Project",
      description: "We moved a woman from a kiosk house to a block house, providing her with dignified and secure housing.",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
      color: "secondary",
    },
    {
      icon: Cake,
      title: "Birthday Project",
      description: "Celebrating birthdays with those who have never celebrated theirs before, bringing joy and dignity to their special day.",
      image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800",
      color: "primary",
    },
    {
      icon: Backpack,
      title: "Schoolbag Project",
      description: "We went out to give school bags to random kids who we found had no bags and were carrying books in their hands.",
      image: "https://images.unsplash.com/photo-1577896851905-dc92411382fc?w=800",
      color: "secondary",
    },
    {
      icon: Heart,
      title: "Feed the Street Kids Project",
      description: "Providing meals and nourishment to street children, ensuring no child goes to bed hungry.",
      image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800",
      color: "primary",
    },
    {
      icon: HandHeart,
      title: "Donation to Widows",
      description: "Supporting widows in our communities with essential supplies and financial assistance during difficult times.",
      image: "https://1drv.ms/i/c/a197da19d37297df/IQRMA9_scW8pRr3vzfsFNEDtAU1XuSfrHn_ntQ67_yVZn9E?width=4104&height=2736",
      color: "secondary",
    },
    {
      icon: DollarSign,
      title: "Giving Start-up Capital",
      description: "Empowering individuals with start-up capital to begin small businesses and create sustainable livelihoods.",
      image: "https://1drv.ms/i/c/a197da19d37297df/IQSdCPJGQFjZSZ6VR0668K9oATMYPoeh_QtPt45vAUc4BsE?width=5472&height=3648",
      color: "primary",
    },
  ];

  const futureProjects = [
    {
      icon: Accessibility,
      title: "Wheelchair Project",
      description: "Providing wheelchairs to individuals with mobility challenges, helping them regain independence and dignity.",
      image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800",
      color: "primary",
    },
    {
      icon: Droplet,
      title: "Borehole Project",
      description: "Drilling boreholes in communities without access to clean water, ensuring safe and reliable water sources.",
      image: "https://images.unsplash.com/photo-1541919329513-35f7af297129?w=800",
      color: "secondary",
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
      {/* Hero Section with Carousel */}
      <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl z-10"></div>
        {/* Background Images */}
        {heroImages.map((img, index) => (
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{
              opacity: currentImageIndex === index ? 1 : 0,
            }}
            transition={{ duration: 1 }}
          >
            <img
              src={img}
              alt={`Impact ${index + 1}`}
              className="w-full h-full object-cover"
              loading={index === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
          </motion.div>
        ))}

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-4xl"
            >
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-primary text-sm tracking-wider mb-6"
              >
                OUR IMPACT
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-[2.5rem] md:text-[4.5rem] lg:text-[5.5rem] leading-tight text-white mb-6"
              >
                Touching lives in the little way we can
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="text-[1.125rem] md:text-[1.25rem] text-white/90 max-w-2xl leading-relaxed"
              >
                Every project, every life touched, every smile created — this is our story of making a difference in communities across Ghana.
              </motion.p>
            </motion.div>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`h-2 rounded-full transition-all ${
                currentImageIndex === index
                  ? "w-12 bg-white"
                  : "w-2 bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Completed Projects */}
      <section className="py-24 bg-background">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="blue-accent-line"></span>
              <p className="text-primary text-sm tracking-wider">THE WORK WE'VE DONE</p>
              <span className="blue-accent-line"></span>
            </div>
            <h2 className="text-[2.5rem] md:text-[4rem] leading-tight">
              Projects That Changed Lives
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-24"
          >
            {completedProjects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
              >
                {/* Image */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className={index % 2 === 1 ? "lg:col-start-2" : ""}
                >
                  <div className="relative">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className={`absolute -top-8 ${
                        index % 2 === 0 ? "-right-8" : "-left-8"
                      } w-32 h-32 ${
                        project.color === "primary" ? "bg-primary/10" : "bg-secondary/10"
                      } rounded-full blur-3xl`}
                    />
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, type: "spring" }}
                    className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl ${
                      project.color === "primary" ? "bg-primary/10" : "bg-secondary/10"
                    } mb-8`}
                  >
                    <project.icon
                      className={`w-10 h-10 ${
                        project.color === "primary" ? "text-primary" : "text-secondary"
                      }`}
                    />
                  </motion.div>

                  <h3 className="text-[2rem] md:text-[2.75rem] leading-tight mb-6">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground text-[1.125rem] leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Future Projects - Call to Action */}
      <section className="bg-gradient-to-br from-primary via-primary to-secondary text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <p className="text-white/90 text-sm tracking-wider mb-4">COMING NEXT</p>
            <h2 className="text-[2.5rem] md:text-[4rem] leading-tight mb-6">
              Future Projects We Need Help With
            </h2>
            <p className="text-[1.125rem] text-white/90 max-w-3xl mx-auto leading-relaxed">
              These are the dreams we're working to make reality. Your support can help us bring these life-changing projects to our communities.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto"
          >
            {futureProjects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
                className="bg-white/10 backdrop-blur-lg rounded-3xl overflow-hidden border border-white/20 hover:bg-white/15 transition-all"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-4 left-4"
                  >
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${
                      project.color === "primary"
                        ? "bg-primary"
                        : "bg-secondary"
                    }`}>
                      <project.icon className="w-8 h-8 text-white" />
                    </div>
                  </motion.div>
                </div>

                {/* Project Content */}
                <div className="p-10">
                  <h3 className="text-[2rem] mb-6">{project.title}</h3>

                  <p className="text-[1.125rem] text-white/90 leading-relaxed mb-8">
                    {project.description}
                  </p>

                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <a 
                      href="#donate"
                      onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        setTimeout(() => {
                          const event = new CustomEvent('navigate', { detail: 'donate' });
                          window.dispatchEvent(event);
                        }, 500);
                      }}
                      className="inline-block bg-white text-primary hover:bg-white/90 px-8 py-3 rounded-full transition-colors"
                    >
                      Support This Project
                    </a>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="bg-white py-24">
        <div className="max-w-[900px] mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-primary text-[5rem] leading-none mb-8"
          >
            "
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[1.75rem] md:text-[2.25rem] leading-snug mb-8"
          >
            We believe in transforming communities through love, compassion, and strategic action. Our work extends beyond immediate relief to create lasting change.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-muted-foreground text-[1.125rem]"
          >
            — PDKODM Foundation Mission
          </motion.p>
        </div>
      </section>
    </div>
  );
}
