import { motion } from "motion/react";
import { useEffect, useState } from "react";
import logo from "figma:asset/28de37ccc511df5dec0874de3dc76b88561645f8.png";

interface PreloaderProps {
  onLoadComplete: () => void;
}

export function Preloader({ onLoadComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // List of critical images to preload
    const imagesToPreload = [
      "figma:asset/bcf393b3cd2dc3423fcbc7226e3eab7e7cfa3a65.png",
      "figma:asset/7c3c8da9adf09681e552b485fe60bcd3a77ddcc9.png",
      "figma:asset/8494631e226ca3c185ae182594c52b2df3ec5941.png",
      "figma:asset/49a642527b391793a9e2b93b2e5bb92e566b6aa3.png",
      "figma:asset/28de37ccc511df5dec0874de3dc76b88561645f8.png",
      "figma:asset/f5838e6224402d626966034506652d2ea68dcfe7.png",
      "https://1drv.ms/i/c/a197da19d37297df/IQRiLLa3r5_tTYBdE9vXMdP3AVHBsHWH_JkLSr3rc88szRM?width=6720&height=4480",
      // Impact page hero images (smaller size for faster load)
      "https://1drv.ms/i/c/a197da19d37297df/IQRMA9_scW8pRr3vzfsFNEDtAU1XuSfrHn_ntQ67_yVZn9E?width=1200&height=800",
      "https://1drv.ms/i/c/a197da19d37297df/IQSdCPJGQFjZSZ6VR0668K9oATMYPoeh_QtPt45vAUc4BsE?width=1200&height=800",
      "https://1drv.ms/i/c/a197da19d37297df/IQQCPpEh_w9wQb0Y5c_-WuDwAUk6Q4Muu3jY2-5wV3Twekg?width=1200&height=800",
      // Project images
      "https://1drv.ms/i/c/a197da19d37297df/IQTOa1v3LwEeT44jP26g3cJfAcn0S1LRd2FzUAGVjlVaBKY?width=6594&height=3679",
      "https://1drv.ms/i/c/a197da19d37297df/IQTC_MMs9_0_RImZPonsKDxNAc6BneeVhAifAFUNnCFvtUk?width=5472&height=3648",
    ];

    let loadedCount = 0;
    const totalImages = imagesToPreload.length;

    // Create a promise for each image
    const imagePromises = imagesToPreload.map((src) => {
      return new Promise<void>((resolve, reject) => {
        const img = new Image();
        
        img.onload = () => {
          loadedCount++;
          setProgress(Math.round((loadedCount / totalImages) * 100));
          resolve();
        };
        
        img.onerror = () => {
          // Still count as loaded even if error to prevent hanging
          loadedCount++;
          setProgress(Math.round((loadedCount / totalImages) * 100));
          resolve();
        };
        
        img.src = src;
      });
    });

    // Wait for all images or timeout after 8 seconds
    Promise.race([
      Promise.all(imagePromises),
      new Promise((resolve) => setTimeout(resolve, 8000))
    ]).then(() => {
      setProgress(100);
      setTimeout(() => {
        setIsComplete(true);
        setTimeout(onLoadComplete, 600);
      }, 500);
    });
  }, [onLoadComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isComplete ? 0 : 1 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
      style={{ pointerEvents: isComplete ? "none" : "auto" }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <motion.img
          src={logo}
          alt="PDKODM Foundation"
          className="h-24 md:h-32 mx-auto mb-8"
          animate={{ 
            scale: [1, 1.05, 1],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <div className="w-64 h-2 bg-muted rounded-full overflow-hidden mb-4">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        
        <motion.p
          className="text-muted-foreground"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Loading... {progress}%
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
