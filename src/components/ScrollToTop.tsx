import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";

const ScrollToTop = () => {
    const { pathname, hash } = useLocation();
    const lenis = useLenis();

    useEffect(() => {
        if (!hash) {
            if (lenis) {
                lenis.scrollTo(0, { immediate: true });
            } else {
                window.scrollTo({ top: 0, behavior: "auto" });
            }
            return;
        }

        // Wait a tick so cross-page lazy route content is mounted before scrolling
        const timer = window.setTimeout(() => {
            const element = document.getElementById(hash.substring(1));
            if (element) {
                if (lenis) {
                    lenis.scrollTo(element);
                } else {
                    element.scrollIntoView({ behavior: "smooth" });
                }
            }
        }, 50);

        return () => window.clearTimeout(timer);
    }, [pathname, hash, lenis]);

    return null;
};

export default ScrollToTop;
