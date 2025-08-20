import { useState, useEffect } from "react";
import { ChevronUp, Phone } from "lucide-react";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Phone Call Button */}
      {isVisible && (
        <a
          href="tel:514-733-0527"
          className="fixed bottom-24 right-6 w-12 h-12 rounded-full gradient-bg shadow-lg flex items-center justify-center text-white z-50 hover:brightness-110 transition-all"
          aria-label="Call now"
        >
          <Phone className="h-6 w-6" />
        </a>
      )}
      
      {/* Scroll to Top Button */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 w-12 h-12 rounded-full gradient-bg shadow-lg flex items-center justify-center text-white z-50 hover:brightness-110 transition-all"
          aria-label="Scroll to top"
        >
          <ChevronUp className="h-6 w-6" />
        </button>
      )}
    </>
  );
};

export default ScrollToTop;