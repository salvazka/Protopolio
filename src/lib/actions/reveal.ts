export function reveal(node: HTMLElement, options?: { threshold?: number; delay?: number }) {
  const threshold = options?.threshold ?? 0.1;
  const delay = options?.delay ?? 0;

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    node.classList.add('revealed');
    return { destroy() {} };
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            node.classList.add('revealed');
          }, delay);
          observer.unobserve(node);
        }
      });
    },
    { threshold }
  );

  node.classList.add('reveal');
  observer.observe(node);

  return {
    destroy() {
      observer.unobserve(node);
    }
  };
}
