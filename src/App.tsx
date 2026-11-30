import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

const A = `${import.meta.env.BASE_URL}assets/`;
const fullPageIds = ["top", "about", "quiz", "types", "blends", "closing", "sources"] as const;
type FullPageId = (typeof fullPageIds)[number];

type ArtItem = [string, string];

const teaTypes: {
  name: string;
  taste: string;
  use: string;
  kind: "tea" | "herbal";
  caffeine: string;
  caffeineScore: number;
  photo: string;
  brew: string;
  process: string;
  color: string;
  art: ArtItem[];
}[] = [
  {
    name: "Green tea",
    taste: "Fresh, grassy, lightly sweet",
    use: "A fresh cup for focused afternoons",
    kind: "tea",
    caffeine: "Moderate",
    caffeineScore: 3,
    photo: "green.png",
    brew: "75–80°C  ·  2–3 min",
    process: "Heated after picking to limit oxidation and preserve its fresh character.",
    color: "#c9d4b8",
    art: [
      ["green-tea-stem.svg", "stem"],
      ["green-tea-leaf-left.svg", "leaf-left"],
      ["green-tea-leaf-right.svg", "leaf-right"],
      ["green-tea-bud.svg", "bud"],
    ],
  },
  {
    name: "Black tea",
    taste: "Bold, malty, rich",
    use: "A strong morning start",
    kind: "tea",
    caffeine: "High",
    caffeineScore: 4,
    photo: "black.png",
    brew: "95–100°C  ·  3–5 min",
    process: "Fully oxidized leaves develop a deep color and bold, malty flavor.",
    color: "#f2c7b8",
    art: [
      ["black-tea-leaf-left.svg", "black-left"],
      ["black-tea-leaf-right.svg", "black-right"],
      ["black-tea-leaf-front.svg", "black-front"],
    ],
  },
  {
    name: "Oolong tea",
    taste: "Floral to roasted, smooth",
    use: "A flexible all-day cup",
    kind: "tea",
    caffeine: "Moderate",
    caffeineScore: 3,
    photo: "oolong.png",
    brew: "85–95°C  ·  3–5 min",
    process: "Partially oxidized leaves range from floral and light to rich and roasted.",
    color: "#fcd8a2",
    art: [
      ["oolong-tea-leaf-left.svg", "oolong-left"],
      ["oolong-tea-leaf-right.svg", "oolong-right"],
      ["oolong-tea-leaf-low.svg", "oolong-low"],
    ],
  },
  {
    name: "White tea",
    taste: "Delicate, light, subtly sweet",
    use: "A gentle afternoon",
    kind: "tea",
    caffeine: "Low to moderate",
    caffeineScore: 2,
    photo: "white.png",
    brew: "75–85°C  ·  2–4 min",
    process: "Young buds and leaves are withered and dried for a delicate cup.",
    color: "#e4d3c2",
    art: [
      ["white-tea-twig.svg", "white-twig"],
      ["white-tea-up.svg", "white-up"],
      ["white-tea-right.svg", "white-right"],
      ["white-tea-leaf.svg", "white-leaf"],
    ],
  },
  {
    name: "Matcha",
    taste: "Rich, creamy, vegetal",
    use: "Calm, lasting energy",
    kind: "tea",
    caffeine: "High",
    caffeineScore: 4,
    photo: "matcha.png",
    brew: "70–80°C  ·  Whisk 30 sec",
    process: "Shade-grown green tea is ground into a fine powder; the whole leaf is consumed.",
    color: "#c9d4b8",
    art: [
      ["matcha-mound.svg", "matcha-mound"],
      ["matcha-grain.svg", "matcha-grain"],
    ],
  },
  {
    name: "Pu-erh tea",
    taste: "Earthy, deep, mellow",
    use: "An earthy cup for slow afternoons",
    kind: "tea",
    caffeine: "Moderate",
    caffeineScore: 3,
    photo: "pu-erh.png",
    brew: "95–100°C  ·  3–5 min",
    process: "A post-fermented tea from Yunnan, traditionally sold as raw or ripe styles.",
    color: "#f2c7b8",
    art: [
      ["puerh-tea-left.svg", "puerh-left"],
      ["puerh-tea-right.svg", "puerh-right"],
      ["puerh-tea-low.svg", "puerh-low"],
      ["puerh-tea-bit.svg", "puerh-bit"],
    ],
  },
  {
    name: "Chamomile",
    taste: "Soft, floral, honeyed",
    use: "Evening wind-down",
    kind: "herbal",
    caffeine: "Caffeine-free",
    caffeineScore: 0,
    photo: "chamomile.png",
    brew: "95–100°C  ·  5–7 min",
    process: "A caffeine-free herbal infusion made from chamomile flowers.",
    color: "#fcd8a2",
    art: [
      ["chamomile-stem.svg", "cham-stem"],
      ["chamomile-leaf.svg", "cham-leaf"],
      ["chamomile-main.svg", "cham-main"],
      ["chamomile-side.svg", "cham-side"],
    ],
  },
  {
    name: "Rooibos",
    taste: "Sweet, nutty, warm",
    use: "Cozy, caffeine-free evenings",
    kind: "herbal",
    caffeine: "Caffeine-free",
    caffeineScore: 0,
    photo: "rooibos.png",
    brew: "95–100°C  ·  5–7 min",
    process: "A naturally caffeine-free infusion made from South African rooibos.",
    color: "#f2c7b8",
    art: [
      ["rooibos-main.svg", "rooibos-main"],
      ["rooibos-loose.svg", "rooibos-loose"],
    ],
  },
];

const blends: {
  name: string;
  ingredients: string;
  description: string;
  method: string;
  color: string;
  art: ArtItem[];
}[] = [
  {
    name: "Sunrise Starter",
    ingredients: "Black tea + cinnamon stick + orange peel",
    description: "Busy mornings that need a warm push.",
    method: "Steep at 95–100°C for 3–5 minutes.",
    color: "#f2c7b8",
    art: [
      ["sunrise-steam.svg", "blend-steam"],
      ["sunrise-cup-handle.svg", "blend-handle"],
      ["sunrise-cup.svg", "blend-cup"],
      ["sunrise-orange.svg", "blend-left"],
      ["sunrise-cinnamon.svg", "blend-right"],
    ],
  },
  {
    name: "Study Session",
    ingredients: "Green or oolong tea + fresh mint",
    description: "Long study blocks with calm focus.",
    method: "Steep green tea at 75–80°C or oolong at 85–95°C; add mint to taste.",
    color: "#c9d4b8",
    art: [
      ["study-steam.svg", "blend-steam"],
      ["study-cup-handle.svg", "blend-handle"],
      ["study-cup.svg", "blend-cup"],
      ["study-mint.svg", "blend-right"],
    ],
  },
  {
    name: "Cozy Cloud",
    ingredients: "Chamomile + lavender + honey",
    description: "Caffeine-free and soothing at night.",
    method: "Steep at 95–100°C for 5–7 minutes; sweeten with honey.",
    color: "#fcd8a2",
    art: [
      ["cozy-steam.svg", "blend-steam"],
      ["cozy-cup-handle.svg", "blend-handle"],
      ["cozy-cup.svg", "blend-cup"],
      ["cozy-right.svg", "blend-right"],
      ["cozy-left.svg", "blend-left"],
      ["cozy-flower.svg", "blend-flower"],
      ["cozy-drop.svg", "blend-drop"],
    ],
  },
  {
    name: "Mint & Ginger",
    ingredients: "Peppermint + sliced ginger + lemon peel",
    description: "A bright, caffeine-free herbal cup with a citrus lift.",
    method: "Steep at 95–100°C for 5–7 minutes.",
    color: "#e4d3c2",
    art: [
      ["digest-teapot.svg", "teapot"],
      ["digest-leaf.svg", "blend-left"],
      ["digest-lemon.svg", "digest-lemon"],
      ["digest-glass-back.svg", "digest-back"],
      ["digest-glass-front.svg", "digest-front"],
    ],
  },
  {
    name: "Warm Spice",
    ingredients: "Rooibos or black tea + cinnamon + cardamom + ginger",
    description: "A chai-style cup for rainy days.",
    method: "Simmer spices briefly; steep black tea for 3–5 minutes or rooibos for 5–7.",
    color: "#fcd8a2",
    art: [
      ["spice-steam.svg", "blend-steam"],
      ["spice-cup-handle.svg", "blend-handle"],
      ["spice-cup.svg", "blend-cup"],
      ["spice-cinnamon-left.svg", "spice-left"],
      ["spice-cinnamon-right.svg", "spice-left2"],
      ["spice-ginger.svg", "spice-ginger"],
      ["spice-cardamom-one.svg", "spice-card1"],
      ["spice-cardamom-two.svg", "spice-card2"],
    ],
  },
  {
    name: "Matcha Calm",
    ingredients: "Matcha + warm oat milk + a little honey",
    description: "A smooth latte for a calm afternoon.",
    method: "Whisk matcha with 70–80°C water, then add warm oat milk.",
    color: "#c9d4b8",
    art: [
      ["matcha-whisk.svg", "whisk"],
      ["matcha-bowl.svg", "bowl"],
      ["matcha-latte-drop.svg", "blend-drop"],
    ],
  },
];

const questions = [
  {
    title: "When do you usually reach for tea?",
    options: [
      "Early morning, before the rush",
      "Mid-afternoon, when I need to focus",
      "Evening, to wind down",
      "Whenever I remember",
    ],
  },
  {
    title: "How much caffeine feels right?",
    options: [
      "A bright, energizing cup",
      "Enough for calm focus",
      "Just a gentle lift",
      "None at all",
    ],
  },
  {
    title: "Which flavor sounds best today?",
    options: ["Bold and malty", "Fresh and grassy", "Floral and soft", "Warm and spiced"],
  },
  {
    title: "What kind of ritual fits your day?",
    options: [
      "Quick and simple",
      "A mindful whisk or steep",
      "A cozy evening pause",
      "Something new to explore",
    ],
  },
];

const matchByAnswer = [
  ["Black tea", "Green tea", "Chamomile", "Oolong tea"],
  ["Black tea", "Green tea", "Oolong tea", "Chamomile"],
  ["Black tea", "Green tea", "Chamomile", "Rooibos"],
  ["Black tea", "Matcha", "Chamomile", "Oolong tea"],
];

function Artwork({ items }: { items: ArtItem[] }) {
  return (
    <div className="artwork" aria-hidden="true">
      {items.map(([file, slot]) => (
        <img key={file} className={slot} src={`${A}${file}`} alt="" />
      ))}
    </div>
  );
}

function CardsCarousel({
  items,
  label,
  className,
}: {
  items: ReactNode[];
  label: string;
  className: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateMetrics = () => {
      const width = track.clientWidth;
      if (!width) return;
      const pages = Math.max(1, Math.round((track.scrollWidth - width) / width) + 1);
      setPageCount(pages);
      setPage(Math.min(pages - 1, Math.round(track.scrollLeft / width)));
    };

    const resizeObserver = new ResizeObserver(updateMetrics);
    resizeObserver.observe(track);
    updateMetrics();
    return () => resizeObserver.disconnect();
  }, [items.length]);

  const goToPage = (nextPage: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: nextPage * track.clientWidth, behavior: "smooth" });
  };

  const updatePage = () => {
    const track = trackRef.current;
    if (!track?.clientWidth) return;
    const nextPage = Math.min(pageCount - 1, Math.round(track.scrollLeft / track.clientWidth));
    setPage((current) => (current === nextPage ? current : nextPage));
  };

  return (
    <div className="carousel-shell">
      <div
        className={`carousel-track ${className}`}
        ref={trackRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={updatePage}
      >
        {items.map((item, index) => (
          <div className="carousel-slide" key={index} data-motion="card">
            {item}
          </div>
        ))}
      </div>
      <div className="carousel-controls">
        <button
          className="carousel-arrow"
          type="button"
          aria-label={`Previous ${label.toLowerCase()}`}
          disabled={page === 0}
          onClick={() => goToPage(Math.max(0, page - 1))}
        >
          <span aria-hidden="true">←</span>
        </button>
        <div className="carousel-pagination" role="group" aria-label={`${label} pages`}>
          {Array.from({ length: pageCount }, (_, index) => (
            <button
              className={`carousel-dot${page === index ? " is-current" : ""}`}
              type="button"
              key={index}
              aria-label={`Go to ${label.toLowerCase()} page ${index + 1}`}
              aria-current={page === index ? "page" : undefined}
              onClick={() => goToPage(index)}
            />
          ))}
        </div>
        <span className="carousel-count" aria-live="polite">
          {page + 1} / {pageCount}
        </span>
        <button
          className="carousel-arrow"
          type="button"
          aria-label={`Next ${label.toLowerCase()}`}
          disabled={page === pageCount - 1}
          onClick={() => goToPage(Math.min(pageCount - 1, page + 1))}
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}

function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const finished = step === questions.length;
  const choose = (choice: number) => {
    if (selected !== null) return;
    setSelected(choice);
    const next = [...answers];
    next[step] = choice;
    setAnswers(next);
    setTimeout(() => {
      setStep((value) => value + 1);
      setSelected(null);
    }, 170);
  };
  const reset = () => {
    setAnswers([]);
    setStep(0);
    setSelected(null);
  };
  const scores = new Map<string, number>();
  answers.forEach((choice, questionIndex) => {
    const match = matchByAnswer[questionIndex]?.[choice];
    if (match) scores.set(match, (scores.get(match) ?? 0) + 1);
  });
  const result = [...scores.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "Oolong tea";
  const resultTea = teaTypes.find((tea) => tea.name === result);

  return (
    <section id="quiz" className="quiz-section panel-wrap" data-motion="section">
      <div className="quiz-intro">
        <p className="eyebrow">01 / FIND YOUR MATCH</p>
        <h2>
          What fits your
          <br />
          lifestyle?
        </h2>
        <p>
          Four questions about your day and your taste point you to one tea and one blend. Think
          about when you drink tea and how much caffeine suits you.
        </p>
        <strong>1 minute · 4 questions · Your kind of cup</strong>
      </div>
      <div className="quiz-card" aria-live="polite">
        <div className="progress">
          <span style={{ width: `${finished ? 100 : (step + 1) * 25}%` }} />
        </div>
        {finished ? (
          <div className="quiz-result" key="quiz-result">
            <p className="eyebrow">YOUR TEA MATCH</p>
            {resultTea && (
              <div className="quiz-result-art" style={{ background: resultTea.color }}>
                <Artwork items={resultTea.art} />
              </div>
            )}
            <h3>{result}</h3>
            <p>A balanced match for your schedule, caffeine comfort, and favorite flavors.</p>
            <button className="option" onClick={reset}>
              Retake the quiz
            </button>
          </div>
        ) : (
          <fieldset key={step} className="question-enter">
            <legend>
              <span className="eyebrow">QUESTION {step + 1} OF 4</span>
              {questions[step].title}
            </legend>
            <div className="options">
              {questions[step].options.map((option, index) => (
                <button
                  className={`option${selected === index ? " selected" : ""}`}
                  key={option}
                  disabled={selected !== null}
                  onClick={() => choose(index)}
                >
                  <b>0{index + 1}</b>
                  <span>{option}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}
      </div>
    </section>
  );
}

function SiteHeader({
  onQuizClick,
  onNavigate,
}: {
  onQuizClick: () => void;
  onNavigate: (id: FullPageId) => void;
}) {
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const ids = ["top", "about", "quiz", "types", "blends"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] },
    );
    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const navigate = (id: FullPageId) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onNavigate(id);
  };

  return (
    <header className="site-header">
      <a className="brand" href="#top" onClick={navigate("top")}>
        <b>Tupas, Nina Isabelle C.</b>
        <span>Technical Writing Blog</span>
      </a>
      <img className="header-rule" src={`${A}header-line.svg`} alt="" aria-hidden="true" />
      <nav aria-label="Main navigation">
        <a
          className={activeSection === "quiz" ? "active" : ""}
          href="#quiz"
          onClick={navigate("quiz")}
        >
          Quiz
        </a>
        <a
          className={activeSection === "types" ? "active" : ""}
          href="#types"
          onClick={navigate("types")}
        >
          Tea Types
        </a>
        <a
          className={activeSection === "blends" ? "active" : ""}
          href="#blends"
          onClick={navigate("blends")}
        >
          Blends
        </a>
        <a
          className={activeSection === "about" ? "active" : ""}
          href="#about"
          onClick={navigate("about")}
        >
          About
        </a>
      </nav>
      <button className="small-cta" onClick={onQuizClick}>
        take the 1-minute quiz
      </button>
    </header>
  );
}

const fullPageLabels = ["Home", "About", "Quiz", "Tea types", "Blends", "Closing", "References"];

function PageProgress({
  activePage,
  onNavigate,
}: {
  activePage: number;
  onNavigate: (pageIndex: number) => void;
}) {
  return (
    <nav className="page-progress" aria-label="Section progress">
      <span
        className="page-progress-fill"
        aria-hidden="true"
        style={{ transform: `scaleY(${activePage / (fullPageIds.length - 1)})` }}
      />
      <ol>
        {fullPageLabels.map((label, index) => (
          <li key={fullPageIds[index]}>
            <button
              type="button"
              aria-label={`Go to ${label}`}
              title={label}
              aria-current={index === activePage ? "step" : undefined}
              onClick={() => onNavigate(index)}
            >
              <span className="progress-marker" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function App() {
  const trackRef = useRef<HTMLDivElement>(null);
  const activePageRef = useRef(0);
  const [activePage, setActivePage] = useState(0);
  const [showTeaPhotos, setShowTeaPhotos] = useState(false);
  const transitioningRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const transitionTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealTargets = document.querySelectorAll<HTMLElement>("[data-motion]");
    const useCssReveal = (target: HTMLElement) => {
      target.classList.add("motion-enter");
      target.addEventListener("animationend", () => target.classList.remove("motion-enter"), {
        once: true,
      });
    };
    if (!("IntersectionObserver" in window)) {
      revealTargets.forEach(useCssReveal);
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const target = entry.target as HTMLElement;
          const isCard = target.dataset.motion === "card";
          const siblingIndex = Array.from(target.parentElement?.children ?? []).indexOf(target);
          if (typeof target.animate !== "function") {
            useCssReveal(target);
            currentObserver.unobserve(target);
            return;
          }
          const animation = target.animate(
            prefersReducedMotion
              ? [{ opacity: 0 }, { opacity: 1 }]
              : isCard
                ? [
                    { opacity: 0, transform: "translate3d(0, 20px, 0) scale(0.985)" },
                    { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
                  ]
                : [
                    { opacity: 0, transform: "translate3d(0, 16px, 0)" },
                    { opacity: 1, transform: "translate3d(0, 0, 0)" },
                  ],
            {
              duration: prefersReducedMotion ? 160 : isCard ? 520 : 620,
              delay: prefersReducedMotion || !isCard ? 0 : (siblingIndex % 4) * 55,
              easing: "cubic-bezier(0.65, 0, 0.35, 1)",
              fill: "both",
            },
          );
          animation.onfinish = () => animation.cancel();
          currentObserver.unobserve(target);
        });
      },
      {
        root: document.querySelector(".fullpage-viewport"),
        rootMargin: "0px 0px -6% 0px",
        threshold: 0.04,
      },
    );
    revealTargets.forEach((target) => revealObserver.observe(target));
    return () => revealObserver.disconnect();
  }, []);

  const scrollableContentForPage = (pageIndex: number) => {
    const page = trackRef.current?.children.item(pageIndex);
    if (!(page instanceof HTMLElement)) return null;

    return (
      Array.from(page.querySelectorAll<HTMLElement>("section, footer, .final-page")).find(
        (content) => {
          const overflowY = window.getComputedStyle(content).overflowY;
          return (
            content.scrollHeight > content.clientHeight + 1 &&
            (overflowY === "auto" || overflowY === "scroll")
          );
        },
      ) ?? null
    );
  };
  const canScrollContent = (content: HTMLElement, direction: number) =>
    direction > 0
      ? content.scrollTop + content.clientHeight < content.scrollHeight - 1
      : content.scrollTop > 1;

  const navigateToPage = (pageIndex: number) => {
    const track = trackRef.current;
    if (
      !track ||
      transitioningRef.current ||
      pageIndex < 0 ||
      pageIndex >= fullPageIds.length ||
      pageIndex === activePageRef.current
    ) {
      return;
    }

    transitioningRef.current = true;
    activePageRef.current = pageIndex;
    setActivePage(pageIndex);
    Array.from(track.children).forEach((page, index) => {
      if (index === pageIndex) {
        page.removeAttribute("inert");
        page.removeAttribute("aria-hidden");
      } else {
        page.setAttribute("inert", "");
        page.setAttribute("aria-hidden", "true");
      }
    });
    track.style.transform = `translate3d(0, -${pageIndex * track.clientHeight}px, 0)`;
    if (transitionTimerRef.current !== null) window.clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = window.setTimeout(
      () => {
        transitioningRef.current = false;
        transitionTimerRef.current = null;
      },
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 250 : 850,
    );
  };

  const navigateToSection = (id: FullPageId) => navigateToPage(fullPageIds.indexOf(id));

  useEffect(() => {
    let wheelCooldown = false;
    let wheelResetTimer: number | null = null;

    const resetWheelCooldown = () => {
      if (wheelResetTimer !== null) window.clearTimeout(wheelResetTimer);
      wheelResetTimer = window.setTimeout(() => {
        wheelCooldown = false;
        wheelResetTimer = null;
      }, 180);
    };

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const direction = event.deltaY > 0 ? 1 : -1;
      const scrollableContent = scrollableContentForPage(activePageRef.current);
      if (scrollableContent && canScrollContent(scrollableContent, direction)) {
        event.preventDefault();
        scrollableContent.scrollTop += event.deltaY;
        return;
      }
      event.preventDefault();

      if (wheelCooldown || transitioningRef.current) {
        wheelCooldown = true;
        resetWheelCooldown();
        return;
      }
      if (Math.abs(event.deltaY) < 20) return;

      wheelCooldown = true;
      navigateToPage(activePageRef.current + (event.deltaY > 0 ? 1 : -1));
      resetWheelCooldown();
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      touchStartRef.current = {
        x: event.touches[0].clientX,
        y: event.touches[0].clientY,
      };
    };

    const handleTouchEnd = (event: TouchEvent) => {
      const start = touchStartRef.current;
      const end = event.changedTouches[0];
      touchStartRef.current = null;
      if (!start || !end || transitioningRef.current) return;

      const deltaX = start.x - end.clientX;
      const deltaY = start.y - end.clientY;
      if (Math.abs(deltaY) < 55 || Math.abs(deltaY) <= Math.abs(deltaX) * 1.2) return;
      const scrollableContent = scrollableContentForPage(activePageRef.current);
      if (scrollableContent && canScrollContent(scrollableContent, deltaY)) {
        scrollableContent.scrollBy({ top: deltaY, behavior: "smooth" });
        return;
      }
      navigateToPage(activePageRef.current + (deltaY > 0 ? 1 : -1));
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
      if (
        event.target instanceof HTMLElement &&
        event.target.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }

      let nextPage: number | null = null;
      if (event.key === "ArrowDown" || event.key === "PageDown") {
        nextPage = activePageRef.current + 1;
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        nextPage = activePageRef.current - 1;
      } else if (event.key === "Home") {
        nextPage = 0;
      } else if (event.key === "End") {
        nextPage = fullPageIds.length - 1;
      }
      if (nextPage === null) return;

      const scrollDirection =
        event.key === "ArrowDown" || event.key === "PageDown"
          ? 1
          : event.key === "ArrowUp" || event.key === "PageUp"
            ? -1
            : 0;
      const scrollableContent =
        scrollDirection === 0 ? null : scrollableContentForPage(activePageRef.current);
      if (scrollableContent && canScrollContent(scrollableContent, scrollDirection)) {
        event.preventDefault();
        scrollableContent.scrollBy({
          top: scrollDirection * Math.max(80, scrollableContent.clientHeight * 0.8),
          behavior: "smooth",
        });
        return;
      }

      event.preventDefault();
      navigateToPage(nextPage);
    };
    const handleResize = () => {
      const track = trackRef.current;
      if (!track) return;

      transitioningRef.current = false;
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }
      track.style.transition = "none";
      track.style.transform = `translate3d(0, -${activePageRef.current * track.clientHeight}px, 0)`;
      track.getBoundingClientRect();
      track.style.removeProperty("transition");
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      if (wheelResetTimer !== null) window.clearTimeout(wheelResetTimer);
      if (transitionTimerRef.current !== null) window.clearTimeout(transitionTimerRef.current);
    };
  }, []);

  return (
    <>
      <SiteHeader onQuizClick={() => navigateToSection("quiz")} onNavigate={navigateToSection} />
      <PageProgress activePage={activePage} onNavigate={navigateToPage} />
      <main className="fullpage-viewport">
        <div
          className="fullpage-track"
          ref={trackRef}
          onTransitionEnd={(event) => {
            if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
            transitioningRef.current = false;
            if (transitionTimerRef.current !== null) {
              window.clearTimeout(transitionTimerRef.current);
              transitionTimerRef.current = null;
            }
          }}
        >
          <div className="fullpage-page fullpage-page--hero">
            <section id="top" className="hero" data-motion="section">
              <div className="hero-leaves" aria-hidden="true">
                <img className="hero-leaf one" src={`${A}hero-leaf-one.svg`} alt="" />
                <img className="hero-leaf two" src={`${A}hero-leaf-two.svg`} alt="" />
                <img className="hero-leaf three" src={`${A}hero-leaf-three.svg`} alt="" />
              </div>
              <h1>Find your Tea Match</h1>
              <p>How to find the perfect tea leaves for your lifestyle</p>
              <button className="cream-cta" onClick={() => navigateToSection("quiz")}>
                Take the 1-minute quiz
              </button>
            </section>
            <img className="hero-rule" src={`${A}hero-divider.svg`} alt="" aria-hidden="true" />
          </div>

          <div className="fullpage-page" aria-hidden="true" inert>
            <section id="about" className="intro content" data-motion="section">
              <p className="eyebrow">A LITTLE LEAF, A DAILY RITUAL</p>
              <h2>A cup that fits your day.</h2>
              <div className="intro-columns">
                <p>
                  A warm cup of tea is my favorite way to start the day. Whether it’s a strong Earl
                  Grey, a bright citrus green tea, or a floral blend, the right cup can make a busy
                  morning feel a little more welcoming. There is no single tea for everyone; the
                  best choice is the one you enjoy.
                </p>
                <p>
                  Green, black, oolong, white, Pu-erh, and matcha come from <i>Camellia sinensis</i>
                  ; the differences come largely from how the leaves are grown and processed. Matcha
                  is powdered green tea. Herbal infusions come from other plants: chamomile and
                  rooibos are caffeine-free, while some others, such as yerba mate, contain caffeine
                  (Harvard T.H. Chan School of Public Health, n.d.; National Library of Medicine,
                  n.d.).
                </p>
              </div>
              <strong className="intro-summary">
                This guide helps you match a tea to your routine. Browse eight tea types, take the
                quiz, check the brew guide, and try a blend this week.
              </strong>
            </section>
          </div>

          <div className="fullpage-page" aria-hidden="true" inert>
            <Quiz />
          </div>

          <div className="fullpage-page" aria-hidden="true" inert>
            <section id="types" className="content" data-motion="section">
              <p className="eyebrow">02 / GET TO KNOW YOUR LEAVES</p>
              <h2>Meet the tea types</h2>
              <div className="tea-view-controls">
                <p className="section-deck">
                  Caffeine varies by leaf and brew; the five-leaf scale is a rough guide, not a
                  measured amount (Mayo Clinic Staff, n.d.).
                </p>
                <button
                  className="tea-photo-toggle"
                  type="button"
                  aria-pressed={showTeaPhotos}
                  onClick={() => setShowTeaPhotos((visible) => !visible)}
                >
                  {showTeaPhotos ? "Show illustrations" : "Show real teas"}
                </button>
              </div>
              <CardsCarousel
                label="Tea types"
                className="tea-grid"
                items={teaTypes.map((tea, index) => (
                  <article className="tea-card" key={tea.name}>
                    <div
                      className={`tea-arch${showTeaPhotos ? " is-photo" : ""}`}
                      style={{ background: tea.color }}
                    >
                      <Artwork items={tea.art} />
                      <img
                        className="tea-photo"
                        src={`${A}${tea.photo}`}
                        alt=""
                        aria-hidden="true"
                      />
                    </div>
                    <div className="tea-card-copy">
                      <span className="tea-kind">
                        {tea.kind === "herbal" ? "HERBAL INFUSION" : "CAMELLIA SINENSIS"}
                        <span>{String(index + 1).padStart(2, "0")}</span>
                      </span>
                      <h3>{tea.name}</h3>
                      <p className="tea-taste">{tea.taste}</p>
                      <p className="tea-process">{tea.process}</p>
                      <div className="tea-card-detail">
                        <span>GOOD FOR</span>
                        <strong>{tea.use}</strong>
                      </div>
                      <div className="tea-meta">
                        <div>
                          <span>CAFFEINE</span>
                          <div
                            className="caffeine-scale"
                            role="img"
                            aria-label={`Approximate caffeine level: ${tea.caffeineScore} out of 5, ${tea.caffeine}; the amount varies by leaf and brew.`}
                          >
                            <span className="caffeine-leaves" aria-hidden="true">
                              {Array.from({ length: 5 }, (_, leafIndex) => (
                                <svg
                                  className={
                                    leafIndex < tea.caffeineScore
                                      ? "caffeine-leaf is-filled"
                                      : "caffeine-leaf"
                                  }
                                  key={leafIndex}
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M20.5 3.5C13.2 3.6 6.3 5.5 4 11.4c-1.6 4 1 7.7 4.9 7.1 5.5-.8 10-7 11.6-15Z" />
                                  <path
                                    className="caffeine-leaf-vein"
                                    d="M6 17c3.5-4 7.2-7.4 12-11.1"
                                  />
                                </svg>
                              ))}
                            </span>
                            <strong aria-hidden="true">{tea.caffeineScore}/5</strong>
                          </div>
                          <small className="caffeine-label">{tea.caffeine}</small>
                        </div>
                        <div>
                          <span>BREW GUIDE</span>
                          <strong>{tea.brew}</strong>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              />
            </section>
          </div>

          <div className="fullpage-page" aria-hidden="true" inert>
            <section id="blends" className="blends panel-wrap" data-motion="section">
              <p className="eyebrow">03 / MIX UP YOUR ROUTINE</p>
              <h2>Six easy blends</h2>
              <p className="section-deck">
                Use these combinations as a starting point, then adjust the ingredients and strength
                to taste.
              </p>
              <CardsCarousel
                label="Tea blends"
                className="blend-grid"
                items={blends.map((blend, index) => (
                  <article
                    className={`blend-card${blend.name === "Cozy Cloud" ? " blend-card--cozy" : ""}`}
                    key={blend.name}
                  >
                    <div className="blend-arch" style={{ background: blend.color }}>
                      <Artwork items={blend.art} />
                    </div>
                    <div className="blend-card-copy">
                      <span className="blend-index">
                        BLEND {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3>{blend.name}</h3>
                      <p className="blend-description">{blend.description}</p>
                      <div className="blend-ingredients">
                        <span>IN THE CUP</span>
                        <strong>{blend.ingredients}</strong>
                      </div>
                      <div className="blend-method">
                        <span>BREW NOTE</span>
                        <p>{blend.method}</p>
                      </div>
                    </div>
                  </article>
                ))}
              />
            </section>
          </div>

          <div className="fullpage-page" aria-hidden="true" inert>
            <section id="closing" className="closing panel-wrap" data-motion="section">
              <h2>Match the caffeine to your schedule.</h2>
              <p>
                Your best tea is the one that fits your schedule, your caffeine comfort, and your
                taste. Buy one small pack from your quiz result, brew it a few ways, and note what
                you like.
              </p>
              <button className="cream-cta" onClick={() => navigateToSection("quiz")}>
                Retake the quiz
              </button>
            </section>
          </div>

          <div className="fullpage-page" aria-hidden="true" inert>
            <div className="final-page">
              <section id="sources" className="sources content" data-motion="section">
                <h2>References</h2>
                <p className="reference-style">APA 7th edition</p>
                <ol className="references">
                  <li>
                    Harvard T.H. Chan School of Public Health. (n.d.). <em>Tea</em>. The Nutrition
                    Source.{" "}
                    <a href="https://nutritionsource.hsph.harvard.edu/food-features/tea/">
                      https://nutritionsource.hsph.harvard.edu/food-features/tea/
                    </a>
                  </li>
                  <li>
                    Mayo Clinic Staff. (n.d.). <em>Caffeine: How much is too much?</em>{" "}
                    <a href="https://www.mayoclinic.org/healthy-lifestyle/nutrition-and-healthy-eating/in-depth/caffeine/art-20045678">
                      https://www.mayoclinic.org/healthy-lifestyle/nutrition-and-healthy-eating/in-depth/caffeine/art-20045678
                    </a>
                  </li>
                  <li>
                    National Library of Medicine. (n.d.). <em>Yerba mate</em>. MedlinePlus.{" "}
                    <a href="https://medlineplus.gov/druginfo/natural/828.html">
                      https://medlineplus.gov/druginfo/natural/828.html
                    </a>
                  </li>
                </ol>
                <p className="brew-note">
                  Brew temperatures and times are general starting points. Check your tea’s package
                  for exact directions.
                </p>
                <small>
                  Illustrations adapted from the supplied reference. The color palette is inspired
                  by “making a hot chocolate” by erinjayee, and the layout by a ceramics-shop
                  mockup.
                </small>
              </section>

              <footer id="footer" className="panel-wrap" data-motion="section">
                <div className="footer-brand">
                  <b>Tupas, Nina Isabelle C.</b>
                  <span>Technical Writing Blog</span>
                </div>
                <div className="footer-links">
                  <a
                    href="#types"
                    onClick={(event) => {
                      event.preventDefault();
                      navigateToSection("types");
                    }}
                  >
                    Tea Guides
                  </a>
                  <a
                    href="#types"
                    onClick={(event) => {
                      event.preventDefault();
                      navigateToSection("types");
                    }}
                  >
                    Brewing Basics
                  </a>
                  <a
                    href="#blends"
                    onClick={(event) => {
                      event.preventDefault();
                      navigateToSection("blends");
                    }}
                  >
                    Blends
                  </a>
                </div>
                <p>
                  © 2026 Written by Tupas, Nina Isabelle C. for a Technical Writing class project.
                </p>
              </footer>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
