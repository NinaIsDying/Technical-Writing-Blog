import { useEffect, useRef, useState, type ReactNode } from "react";

const A = `${import.meta.env.BASE_URL}assets/`;

type ArtItem = [string, string];

const teaTypes: {
  name: string;
  taste: string;
  use: string;
  caffeine: string;
  brew: string;
  process: string;
  color: string;
  art: ArtItem[];
}[] = [
  {
    name: "Green tea",
    taste: "Fresh, grassy, lightly sweet",
    use: "Steady focus for study",
    caffeine: "Contains caffeine",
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
    caffeine: "Contains caffeine",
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
    caffeine: "Contains caffeine",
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
    caffeine: "Contains caffeine",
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
    caffeine: "Contains caffeine",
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
    use: "After a heavy meal",
    caffeine: "Contains caffeine",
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
    caffeine: "Naturally caffeine-free",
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
    caffeine: "Naturally caffeine-free",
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
    name: "Gentle Digest",
    ingredients: "Peppermint + sliced ginger + lemon peel",
    description: "After heavy meals. Caffeine-free and zesty.",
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
          <div className="carousel-slide" key={index} data-reveal>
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
  const result = answers.includes(3)
    ? "Chamomile"
    : answers[1] === 0
      ? "Black tea"
      : answers[2] === 1
        ? "Green tea"
        : "Oolong tea";
  const resultTea = teaTypes.find((tea) => tea.name === result);

  return (
    <section id="quiz" className="quiz-section panel-wrap" data-reveal>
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

export default function App() {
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

    const revealTargets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    document.documentElement.classList.add("motion-ready");
    const revealObserver = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    revealTargets.forEach((target) => revealObserver.observe(target));

    return () => {
      observer.disconnect();
      revealObserver.disconnect();
      revealTargets.forEach((target) => target.classList.add("is-visible"));
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  const scrollToQuiz = () =>
    document.querySelector("#quiz")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top">
          <b>Tupas, Nina Isabelle C.</b>
          <span>Technical Writing Blog</span>
        </a>
        <img className="header-rule" src={`${A}header-line.svg`} alt="" aria-hidden="true" />
        <nav aria-label="Main navigation">
          <a className={activeSection === "types" ? "active" : ""} href="#types">
            Tea Types
          </a>
          <a className={activeSection === "quiz" ? "active" : ""} href="#quiz">
            Quiz
          </a>
          <a className={activeSection === "blends" ? "active" : ""} href="#blends">
            Blends
          </a>
          <a className={activeSection === "about" ? "active" : ""} href="#about">
            About
          </a>
        </nav>
        <button className="small-cta" onClick={scrollToQuiz}>
          take the 1-minute quiz
        </button>
      </header>

      <section id="top" className="hero" data-reveal>
        <div className="hero-leaves" aria-hidden="true">
          <img className="hero-leaf one" src={`${A}hero-leaf-one.svg`} alt="" />
          <img className="hero-leaf two" src={`${A}hero-leaf-two.svg`} alt="" />
          <img className="hero-leaf three" src={`${A}hero-leaf-three.svg`} alt="" />
        </div>
        <h1>Find your Tea Match</h1>
        <p>How to find the perfect tea leaves for your lifestyle</p>
        <button className="cream-cta" onClick={scrollToQuiz}>
          Take the 1-minute quiz
        </button>
      </section>
      <img className="hero-rule" src={`${A}hero-divider.svg`} alt="" aria-hidden="true" />

      <section id="about" className="intro content" data-reveal>
        <p className="eyebrow">A LITTLE LEAF, A DAILY RITUAL</p>
        <h2>A cup that fits your day.</h2>
        <div className="intro-columns">
          <p>
            A warm cup of tea is my favorite way to start the day. Whether it’s a strong Earl Grey,
            a bright citrus green tea, or a floral blend, the right cup can make a busy morning feel
            a little more welcoming. There is no single tea for everyone; the best choice is the one
            you enjoy.
          </p>
          <p>
            Green, black, oolong, white, Pu-erh, and matcha come from <i>Camellia sinensis</i>; the
            differences come largely from how the leaves are grown and processed. Matcha is powdered
            green tea. Herbal infusions come from other plants: chamomile and rooibos are
            caffeine-free, while some others, such as yerba mate, contain caffeine.
          </p>
        </div>
        <strong className="intro-summary">
          This guide helps you match a tea to your routine. Browse eight tea types, take the quiz,
          check the brew guide, and try a blend this week.
        </strong>
      </section>

      <Quiz />

      <section id="types" className="content" data-reveal>
        <p className="eyebrow">02 / GET TO KNOW YOUR LEAVES</p>
        <h2>Meet the tea types</h2>
        <p className="section-deck">
          Traditional teas contain caffeine, but the amount varies with the leaf, serving, and
          brewing. Chamomile and rooibos are caffeine-free herbal infusions.
        </p>
        <CardsCarousel
          label="Tea types"
          className="tea-grid"
          items={teaTypes.map((tea, index) => (
            <article className="tea-card" key={tea.name}>
              <div className="tea-arch" style={{ background: tea.color }}>
                <Artwork items={tea.art} />
              </div>
              <div className="tea-card-copy">
                <span className="tea-kind">
                  {tea.caffeine.startsWith("Naturally") ? "HERBAL INFUSION" : "CAMELLIA SINENSIS"}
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
                    <strong>{tea.caffeine}</strong>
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

      <section id="blends" className="blends panel-wrap" data-reveal>
        <p className="eyebrow">03 / MIX UP YOUR ROUTINE</p>
        <h2>Six easy blends</h2>
        <p className="section-deck">
          Six simple combinations to try at home. Use the steeping notes as a starting point, then
          adjust the ingredients and strength to your taste.
        </p>
        <CardsCarousel
          label="Tea blends"
          className="blend-grid"
          items={blends.map((blend, index) => (
            <article className="blend-card" key={blend.name}>
              <div className="blend-arch" style={{ background: blend.color }}>
                <Artwork items={blend.art} />
              </div>
              <div className="blend-card-copy">
                <span className="blend-index">BLEND {String(index + 1).padStart(2, "0")}</span>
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

      <section className="tips content" data-reveal>
        <p className="eyebrow">04 / SMALL CHANGES, BETTER TEA</p>
        <h2>Mistakes to avoid</h2>
        <div className="tip-grid">
          <article>
            <h3>Common mistakes</h3>
            <strong>Boiling water on delicate tea.</strong>
            <p>
              Hot water can make green and white teas taste more bitter. Follow the package guide.
            </p>
            <strong>Steeping too long.</strong>
            <p>Set a timer. Strong tea is not always better tea.</p>
            <strong>Choosing by packaging.</strong>
            <p>Choose by the flavor and caffeine level that suit your routine.</p>
          </article>
          <article>
            <h3>Quick FAQ</h3>
            <strong>Is herbal tea “real” tea?</strong>
            <p>
              Herbal infusions are not made from <i>Camellia sinensis</i>. Many are caffeine-free,
              but some, including yerba mate, contain caffeine.
            </p>
            <strong>Loose leaf or tea bags?</strong>
            <p>
              Loose leaf lets you adjust the amount easily; a quality tea bag can still make a good
              cup.
            </p>
          </article>
        </div>
      </section>

      <section className="closing panel-wrap" data-reveal>
        <h2>Match the caffeine to your schedule.</h2>
        <p>
          Your best tea is the one that fits your schedule, your caffeine comfort, and your taste.
          Buy one small pack from your quiz result, brew it a few ways, and note what you like.
        </p>
        <button className="cream-cta" onClick={scrollToQuiz}>
          Retake the quiz
        </button>
      </section>

      <section className="sources content" data-reveal>
        <h2>Sources</h2>
        <p>
          01&nbsp; Harvard T.H. Chan School of Public Health, The Nutrition Source: Tea
          <br />
          <a href="https://nutritionsource.hsph.harvard.edu/food-features/tea/">
            nutritionsource.hsph.harvard.edu/food-features/tea/
          </a>
        </p>
        <p>
          02&nbsp; Mayo Clinic: Caffeine, how much is too much?
          <br />
          <a href="https://mayoclinic.org/healthy-lifestyle/nutrition-and-healthy-eating/in-depth/caffeine/art-20045678">
            mayoclinic.org/healthy-lifestyle/nutrition-and-healthy-eating/in-depth/caffeine/art-20045678
          </a>
        </p>
        <p>
          03&nbsp; Brew temperatures and times are common guidelines. Check your tea’s package for
          exact directions.
        </p>
        <small>
          Illustrations adapted from the supplied reference. The color palette is inspired by
          “making a hot chocolate” by erinjayee, and the layout by a ceramics-shop mockup.
        </small>
      </section>

      <footer className="panel-wrap" data-reveal>
        <div className="footer-brand">
          <b>Tupas, Nina Isabelle C.</b>
          <span>Technical Writing Blog</span>
        </div>
        <div className="footer-links">
          <a href="#types">Tea Guides</a>
          <a href="#types">Brewing Basics</a>
          <a href="#blends">Blends</a>
        </div>
        <p>© 2026 Written by Tupas, Nina Isabelle C. for a Technical Writing class project.</p>
      </footer>
    </main>
  );
}
