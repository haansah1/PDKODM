import { motion } from "motion/react";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Play, Image as ImageIcon } from "lucide-react";

export function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const photos = [
    // All OneDrive photos
    {
      url: "https://1drv.ms/i/c/a197da19d37297df/IQT4gJTXBfmtSpwPJo8jeI7FAbOAEn95HdpGK9-ggSTvxzc?width=4480&height=6720",
      title: "Prophet Daniel Kwame Osae Djan",
      category: "Leadership",
    },
    {
      url: "https://1drv.ms/i/c/a197da19d37297df/IQRMA9_scW8pRr3vzfsFNEDtAU1XuSfrHn_ntQ67_yVZn9E?width=4104&height=2736",
      title: "Widows Support Project",
      category: "Community Outreach",
    },
    {
      url: "https://1drv.ms/i/c/a197da19d37297df/IQSdCPJGQFjZSZ6VR0668K9oATMYPoeh_QtPt45vAUc4BsE?width=5472&height=3648",
      title: "Start-up Capital Distribution",
      category: "Economic Empowerment",
    },
    {
      url: "https://1drv.ms/i/c/a197da19d37297df/IQQCPpEh_w9wQb0Y5c_-WuDwAUk6Q4Muu3jY2-5wV3Twekg?width=5472&height=3648",
      title: "Community Engagement",
      category: "Outreach",
    },
    {
      url: "https://1drv.ms/i/c/a197da19d37297df/IQTC_MMs9_0_RImZPonsKDxNAc6BneeVhAifAFUNnCFvtUk?width=5472&height=3648",
      title: "Birthday Celebration Project",
      category: "Community Joy",
    },
    {
      url: "https://1drv.ms/i/c/a197da19d37297df/IQRiLLa3r5_tTYBdE9vXMdP3AVHBsHWH_JkLSr3rc88szRM?width=6720&height=4480",
      title: "Community Gathering",
      category: "Impact",
    },
    {
      url: "https://1drv.ms/i/c/a197da19d37297df/IQTOa1v3LwEeT44jP26g3cJfAcn0S1LRd2FzUAGVjlVaBKY?width=6594&height=3679",
      title: "Scholarship Program",
      category: "Education",
    },
    {
      url: "https://1drv.ms/i/c/a197da19d37297df/IQSyMqZAxhKYR4HPcnPvWAtOASL6n3ZQBKiSSdoeV8fQ3tk?width=1920&height=1080",
      title: "Support PDKODM Foundation",
      category: "Donate",
    },
  ];

  const videos = [
    {
      thumbnail: "https://images.unsplash.com/photo-1576085898323-218337e3e43c?w=800",
      title: "PDKODM Foundation - Our Story",
      description: "Watch how we're making a difference in communities across Ghana",
      embedUrl: "https://www.youtube.com/embed/XAh4i2k838Y?start=166",
      videoId: "XAh4i2k838Y",
    },
    {
      thumbnail: `https://img.youtube.com/vi/RH1ik6kqBT8/maxresdefault.jpg`,
      title: "Community Impact & Outreach",
      description: "See our work in action across various communities",
      embedUrl: "https://www.youtube.com/embed/RH1ik6kqBT8",
      videoId: "RH1ik6kqBT8",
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
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 relative overflow-hidden">
        <div className="absolute top-10 left-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl"></div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="blue-accent-line"></span>
            <p className="text-primary text-sm tracking-wider">GALLERY</p>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[3rem] md:text-[5rem] leading-tight max-w-4xl mb-8"
          >
            Moments that matter
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-[1.25rem] text-muted-foreground max-w-3xl leading-relaxed"
          >
            Explore the visual story of our impact through photos and videos that capture the joy, hope, and transformation in the communities we serve.
          </motion.p>
        </div>
      </section>

      {/* Gallery Tabs */}
      <section className="py-24 bg-background">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <Tabs defaultValue="photos" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-16 h-14 bg-white border-2 border-border rounded-full p-1">
              <TabsTrigger
                value="photos"
                className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-white text-[1.125rem] flex items-center gap-2"
              >
                <ImageIcon className="w-5 h-5" />
                Photo Gallery
              </TabsTrigger>
              <TabsTrigger
                value="videos"
                className="rounded-full data-[state=active]:bg-secondary data-[state=active]:text-white text-[1.125rem] flex items-center gap-2"
              >
                <Play className="w-5 h-5" />
                Video Gallery
              </TabsTrigger>
            </TabsList>

            {/* Photo Gallery */}
            <TabsContent value="photos" className="mt-0">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {photos.map((photo, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ y: -10, scale: 1.03 }}
                    transition={{ duration: 0.3 }}
                    className="group cursor-pointer"
                    onClick={() => setSelectedImage(photo.url)}
                  >
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                      <ImageWithFallback
                        src={photo.url}
                        alt={photo.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <p className="text-white/80 text-sm mb-2">{photo.category}</p>
                          <h3 className="text-white text-[1.25rem]">{photo.title}</h3>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>

            {/* Video Gallery */}
            <TabsContent value="videos" className="mt-0">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 lg:grid-cols-2 gap-12"
              >
                {videos.map((video, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="group"
                  >
                    <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg mb-6">
                      <iframe
                        width="100%"
                        height="100%"
                        src={video.embedUrl}
                        title={video.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      ></iframe>
                    </div>
                    <h3 className="text-[1.75rem] mb-3">{video.title}</h3>
                    <p className="text-muted-foreground text-[1.125rem] leading-relaxed">
                      {video.description}
                    </p>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-16 text-center"
              >
                <p className="text-muted-foreground text-[1.125rem]">
                  More videos coming soon! Follow us on social media to stay updated with our latest stories.
                </p>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-white py-24">
        <div className="max-w-[900px] mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight mb-6">
              Be part of our story
            </h2>
            <p className="text-muted-foreground text-[1.125rem] mb-10 leading-relaxed">
              Every image tells a story of hope, transformation, and community. Your support helps us create more of these moments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6 cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="relative max-w-6xl max-h-[90vh]"
          >
            <ImageWithFallback
              src={selectedImage}
              alt="Gallery image"
              className="w-full h-full object-contain rounded-2xl"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <span className="text-white text-2xl">×</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
