import { motion } from "motion/react";
import {
  Heart,
  Shield,
  Users,
  Target,
  Lightbulb,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Compassion",
      description:
        "We lead with empathy and care for all individuals.",
    },
    {
      icon: Shield,
      title: "Integrity",
      description:
        "We operate with honesty and transparency in all our actions.",
    },
    {
      icon: Users,
      title: "Service",
      description:
        "We are dedicated to serving communities with excellence.",
    },
    {
      icon: Target,
      title: "Accountability",
      description:
        "We take responsibility for our commitments and outcomes.",
    },
    {
      icon: Lightbulb,
      title: "Empowerment",
      description:
        "We equip individuals to build sustainable futures.",
    },
  ];

  const stories = [
    {
      name: "Amina",
      role: "Community Leader, Accra",
      quote:
        "In the aftermath of heavy floods in their village outside Kampala, sisters Amina and Leila saw families struggling not just with shelter — but with hunger. What started as a tea-shared meals turned into a community kitchen serving over 40 families daily.",
      image:
        "https://images.unsplash.com/photo-1702236254532-38a12197222b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY2hpbGRyZW4lMjBzbWlsaW5nfGVufDF8fHx8MTc2MDI3MDcyMnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Kwame",
      role: "Student, Kumasi",
      quote:
        "Thanks to the scholarship program, I'm now the first person in my family to attend university. This opportunity has changed not just my life, but my entire family's future.",
      image:
        "https://images.unsplash.com/photo-1666281269793-da06484657e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBjbGFzc3Jvb20lMjBhZnJpY2F8ZW58MXx8fHwxNzYwMjcwNzIyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  // 18 team members
  const teamMembers = [
    {
      name: "Daniel K. Osae Djan",
      title: "Founder & President",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    },
    {
      name: "Sarah Mensah",
      title: "Executive Director",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
    },
    {
      name: "Kwame Asante",
      title: "Program Coordinator",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    },
    {
      name: "Ama Owusu",
      title: "Finance Manager",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
    },
    {
      name: "Kofi Boateng",
      title: "Outreach Lead",
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400",
    },
    {
      name: "Akosua Darko",
      title: "Education Officer",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    },
    {
      name: "Yaw Mensah",
      title: "Health Programs",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    },
    {
      name: "Abena Adjei",
      title: "Community Liaison",
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
    },
    {
      name: "Kwabena Osei",
      title: "Volunteer Coordinator",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    },
    {
      name: "Efua Mensah",
      title: "Communications",
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
    },
    {
      name: "Emmanuel Tetteh",
      title: "Logistics Manager",
      image:
        "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400",
    },
    {
      name: "Adjoa Ofori",
      title: "Project Assistant",
      image:
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400",
    },
    {
      name: "Isaac Agyeman",
      title: "Field Officer",
      image:
        "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400",
    },
    {
      name: "Maame Serwaa",
      title: "Partnership Lead",
      image:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
    },
    {
      name: "Kwesi Ansah",
      title: "Operations Manager",
      image:
        "https://images.unsplash.com/photo-1520341280432-4749d4d7bcf9?w=400",
    },
    {
      name: "Nana Yaa",
      title: "Youth Programs",
      image:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400",
    },
    {
      name: "Samuel Appiah",
      title: "Data Officer",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    },
    {
      name: "Grace Boateng",
      title: "Admin Assistant",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-background py-20 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-6"
          >
            <p className="text-primary text-sm tracking-wider">
              ABOUT US
            </p>
            <span className="blue-accent-dot"></span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[3rem] md:text-[5rem] leading-tight max-w-4xl mb-8"
          >
            We are PDKODM Foundation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-[1.25rem] text-muted-foreground max-w-3xl leading-relaxed"
          >
            A non-profit organization committed to uplifting
            communities through education, healthcare, and
            sustainable development initiatives across Ghana.
          </motion.p>
        </div>
      </section>

      {/* The Founder */}
      <section className="bg-gradient-to-br from-secondary via-secondary to-primary text-white py-24 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <p className="text-white/80 text-sm tracking-wider">
                  THE FOUNDER
                </p>
                <span className="blue-accent-line opacity-50"></span>
              </div>
              <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight mb-8 animate-fade-in-up">
                Prophet Daniel Kwame Osae Djan
              </h2>
              <p className="text-white/90 text-[1.125rem] leading-relaxed mb-6 animate-slide-in-left">
                Prophet Daniel Kwame Osae Djan is the founder of
                The Glorious City Church and the PDKODM
                Foundation. His passion for people and purpose
                drives his vision to see lives transformed
                through practical acts of kindness and
                empowerment.
              </p>
              <p
                className="text-white/90 text-[1.125rem] leading-relaxed animate-slide-in-left"
                style={{ animationDelay: "0.2s" }}
              >
                With a deep commitment to serving communities
                and inspiring hope, he has dedicated his life to
                creating sustainable change and opportunities
                for those in need across Ghana and beyond.
              </p>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://1drv.ms/i/c/a197da19d37297df/IQT4gJTXBfmtSpwPJo8jeI7FAbOAEn95HdpGK9-ggSTvxzc?width=4480&height=6720"
                  alt="Prophet Daniel Kwame Osae Djan"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-white py-24 relative overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute -top-8 -right-8 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"
              />
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800"
                  alt="PDKODM Foundation Story"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="blue-accent-dot"></span>
                <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight">
                  Our Story
                </h2>
              </div>

              <div className="space-y-6 text-muted-foreground text-[1.125rem] leading-relaxed">
                <p className="animate-fade-in-up">
                  PDKODM Foundation was born from a simple yet
                  powerful vision: to touch lives in the little
                  way we can. We recognized that lasting change
                  doesn't always require grand gestures —
                  sometimes, it's the small acts of compassion
                  that make the biggest difference.
                </p>

                <p
                  className="animate-fade-in-up"
                  style={{ animationDelay: "0.2s" }}
                >
                  Our journey began in the heart of Ghana, where
                  we witnessed firsthand the challenges faced by
                  vulnerable communities. Rather than turning
                  away, we chose to act. What started as a small
                  outreach program has grown into a
                  comprehensive foundation touching lives across
                  multiple regions.
                </p>

                <p
                  className="animate-fade-in-up"
                  style={{ animationDelay: "0.4s" }}
                >
                  Today, we stand as a beacon of hope, bridging
                  the gap between those who have resources and
                  those who need them. Through education,
                  healthcare, and community development, we're
                  not just providing aid — we're empowering
                  individuals to build better futures for
                  themselves and their families.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-background py-24 relative overflow-hidden">
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-secondary/10 mb-8">
                <Target className="w-10 h-10 text-secondary" />
              </div>
              <h2 className="text-[2.5rem] leading-tight mb-6">
                Our Vision
              </h2>
              <span className="blue-accent-line mb-6 block"></span>
              <p className="text-muted-foreground text-[1.125rem] leading-relaxed">
                A world where every individual has access to
                hope, opportunity, and sustainable growth. We
                envision communities empowered to create their
                own solutions and build brighter futures.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 mb-8">
                <Heart className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-[2.5rem] leading-tight mb-6">
                Our Mission
              </h2>
              <span className="blue-accent-line mb-6 block"></span>
              <p className="text-muted-foreground text-[1.125rem] leading-relaxed">
                To inspire hope and improve lives through
                compassionate outreach, education, and
                sustainable community development — empowering
                individuals to live with dignity and purpose.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="blue-accent-dot"></span>
              <p className="text-primary text-sm tracking-wider">
                OUR VALUES
              </p>
              <span className="blue-accent-dot"></span>
            </div>
            <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight">
              What Guides Us
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 ${
                    index % 2 === 0
                      ? "bg-primary/10"
                      : "bg-secondary/10"
                  }`}
                >
                  <value.icon
                    className={`w-10 h-10 ${
                      index % 2 === 0
                        ? "text-primary"
                        : "text-secondary"
                    }`}
                  />
                </motion.div>
                <h3 className="text-[1.25rem] mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Members */}
      <section className="bg-gradient-to-br from-background to-muted py-24 relative overflow-hidden">
        <div className="absolute top-20 right-20 w-48 h-48 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="blue-accent-line"></span>
              <p className="text-secondary text-sm tracking-wider">
                OUR TEAM
              </p>
              <span className="blue-accent-line"></span>
            </div>
            <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight mb-6">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground text-[1.125rem] max-w-3xl mx-auto">
              Dedicated individuals working together to create
              lasting change in communities across Ghana
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.05 }}
                className="text-center group"
              >
                <div className="relative mb-4">
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:border-primary transition-colors">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {index === 0 && (
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary rounded-full flex items-center justify-center shadow-lg">
                      <Heart className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
                <h4 className="text-sm mb-1 group-hover:text-primary transition-colors">
                  {member.name}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {member.title}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="bg-white py-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-primary text-sm tracking-wider mb-4">
              VOICES FROM THE FIELD
            </p>
            <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight">
              Stories of Impact
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {stories.map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                  <ImageWithFallback
                    src={story.image}
                    alt={story.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 w-3 h-3 bg-secondary rounded-full"></div>
                </div>
                <div className="text-primary text-[5rem] leading-none mb-4">
                  "
                </div>
                <p className="text-muted-foreground text-[1.125rem] leading-relaxed mb-6 animate-fade-in-up">
                  {story.quote}
                </p>
                <div>
                  <p className="font-medium">{story.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {story.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-[900px] mx-auto px-6 lg:px-12 text-center relative">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[2.5rem] md:text-[3.5rem] leading-tight mb-6"
          >
            Join Our Mission
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[1.125rem] opacity-95"
          >
            Together, we can create lasting change in
            communities across Ghana. Whether through donations,
            volunteering, or partnerships, your support makes
            all the difference.
          </motion.p>
        </div>
      </section>
    </div>
  );
}