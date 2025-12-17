export const useTimeBasedScroll = () => {
  const [timeOffset, setTimeOffset] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef(null);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let velocity = 0;
    let lastTime = Date.now();

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const currentTime = Date.now();
      const deltaTime = currentTime - lastTime;
      
      if (deltaTime > 0) {
        velocity = (currentScrollY - lastScrollY) / deltaTime;
        
        // Convert scroll velocity to time offset
        const newTimeOffset = velocity * 0.1;
        setTimeOffset(prev => Math.max(-1, Math.min(1, prev + newTimeOffset)));
        
        setIsScrolling(true);
        
        // Clear previous timeout
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }
        
        // Set timeout to reset scrolling state
        scrollTimeoutRef.current = setTimeout(() => {
          setIsScrolling(false);
          setTimeOffset(0);
        }, 100);
      }
      
      lastScrollY = currentScrollY;
      lastTime = currentTime;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  return { timeOffset, isScrolling };
};