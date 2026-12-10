// 목차(ToC): 지금 읽고 있는 섹션의 링크에 aria-current를 붙인다.
const tocLinks = Array.from(
  document.querySelectorAll<HTMLAnchorElement>('[data-toc-section]'),
);
const tocSections = tocLinks
  .map((link) => document.getElementById(link.dataset.tocSection ?? ''))
  .filter((section): section is HTMLElement => section !== null);

let activeId = '';

const setActive = (id: string) => {
  if (id === activeId) return;
  activeId = id;
  tocLinks.forEach((link) => {
    const isActive = link.dataset.tocSection === id;
    if (isActive) {
      link.setAttribute('aria-current', 'true');
      // 목차 줄이 가로로 넘칠 때 활성 링크가 보이게 목차 줄만 옆으로 민다.
      // scrollIntoView는 페이지 전체를 위아래로 움직일 수 있어서 쓰지 않는다.
      const toc = link.parentElement;
      if (toc && toc.scrollWidth > toc.clientWidth) {
        const left =
          link.offsetLeft - toc.clientWidth / 2 + link.offsetWidth / 2;
        toc.scrollTo({ left, behavior: 'smooth' });
      }
    } else {
      link.removeAttribute('aria-current');
    }
  });
};

const updateActive = () => {
  // 고정 헤더와 목차 줄 바로 아래를 기준선으로 삼는다.
  const line = (window.innerWidth >= 768 ? 124 : 76) + 8;
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;

  let current = '';
  if (atBottom && tocSections.length > 0) {
    current = tocSections[tocSections.length - 1].id;
  } else {
    for (const section of tocSections) {
      if (section.getBoundingClientRect().top <= line) current = section.id;
    }
  }
  setActive(current);
};

let ticking = false;
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    updateActive();
  });
};

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
updateActive();
