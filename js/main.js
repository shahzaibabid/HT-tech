if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('[data-intro] > *', { y: 24, autoAlpha: 0, stagger: .12, duration: .9, ease: 'power3.out' });
    gsap.utils.toArray('[data-reveal]').forEach(el => gsap.from(el, { y: 24, autoAlpha: 0, duration: .7, scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
    gsap.to('.visual', { y: -14, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  });
}
document.getElementById('enquiry')?.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  // Apni asli email yahan likhein
  location.href = 'mailto:hello@example.com?subject=' + encodeURIComponent('Enquiry from ' + d.get('name')) + '&body=' + encodeURIComponent(d.get('message') + '\n\n' + d.get('email'));
});
