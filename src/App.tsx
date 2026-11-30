import { useState } from "react";

const A = "/assets/";

type ArtItem = [string, string];

const teaTypes: {
  name: string;
  taste: string;
  use: string;
  caffeine: string;
  brew: string;
  color: string;
  art: ArtItem[];
}[] = [
  {
    name: "Green tea",
    taste: "Fresh, grassy, lightly sweet",
    use: "Steady focus for study",
    caffeine: "20–45 mg",
    brew: "75–80°C  ·  2–3 min",
    color: "#c9d4b8",
    art: [
      ["172f9.svg", "stem"],
      ["a9d37.svg", "leaf-left"],
      ["bd7d4.svg", "leaf-right"],
      ["c9af8.svg", "bud"],
    ],
  },
  {
    name: "Black tea",
    taste: "Bold, malty, rich",
    use: "A strong morning start",
    caffeine: "40–70 mg",
    brew: "95–100°C  ·  3–5 min",
    color: "#f2c7b8",
    art: [
      ["a9133.svg", "black-left"],
      ["d316c.svg", "black-right"],
      ["1f1e0.svg", "black-front"],
    ],
  },
  {
    name: "Oolong tea",
    taste: "Floral to roasted, smooth",
    use: "A flexible all-day cup",
    caffeine: "30–50 mg",
    brew: "85–95°C  ·  3–5 min",
    color: "#fcd8a2",
    art: [
      ["f3e25.svg", "oolong-left"],
      ["a2b5e.svg", "oolong-right"],
      ["64fd8.svg", "oolong-low"],
    ],
  },
  {
    name: "White tea",
    taste: "Delicate, light, subtly sweet",
    use: "A gentle afternoon",
    caffeine: "15–30 mg",
    brew: "75–85°C  ·  2–4 min",
    color: "#e4d3c2",
    art: [
      ["16091.svg", "white-twig"],
      ["9a36f.svg", "white-up"],
      ["b1c9a.svg", "white-right"],
      ["2b821.svg", "white-leaf"],
    ],
  },
  {
    name: "Matcha",
    taste: "Rich, creamy, vegetal",
    use: "Calm, lasting energy",
    caffeine: "30–70 mg",
    brew: "70–80°C  ·  Whisk 30 sec",
    color: "#c9d4b8",
    art: [
      ["7bcdc.svg", "matcha-mound"],
      ["5829f.svg", "matcha-grain"],
    ],
  },
  {
    name: "Pu-erh tea",
    taste: "Earthy, deep, mellow",
    use: "After a heavy meal",
    caffeine: "30–70 mg",
    brew: "95–100°C  ·  3–5 min",
    color: "#f2c7b8",
    art: [
      ["a0ceb.svg", "puerh-left"],
      ["86bc7.svg", "puerh-right"],
      ["d8923.svg", "puerh-low"],
      ["61d6b.svg", "puerh-bit"],
    ],
  },
  {
    name: "Chamomile",
    taste: "Soft, floral, honeyed",
    use: "Evening wind-down",
    caffeine: "0 mg",
    brew: "95–100°C  ·  5–7 min",
    color: "#fcd8a2",
    art: [
      ["b91eb.svg", "cham-stem"],
      ["bc313.svg", "cham-leaf"],
      ["2406e.svg", "cham-main"],
      ["a0dfb.svg", "cham-side"],
    ],
  },
  {
    name: "Rooibos",
    taste: "Sweet, nutty, warm",
    use: "Cozy, caffeine-free evenings",
    caffeine: "0 mg",
    brew: "95–100°C  ·  5–7 min",
    color: "#f2c7b8",
    art: [
      ["b1cb0.svg", "rooibos-main"],
      ["240a7.svg", "rooibos-loose"],
    ],
  },
];

const blends: {
  name: string;
  ingredients: string;
  description: string;
  color: string;
  art: ArtItem[];
}[] = [
  {
    name: "Sunrise Starter",
    ingredients: "Black tea + cinnamon stick + orange peel",
    description: "Busy mornings that need a warm push.",
    color: "#f2c7b8",
    art: [
      ["71c8a.svg", "blend-steam"],
      ["e5438.svg", "blend-handle"],
      ["bd488.svg", "blend-cup"],
      ["ded1a.svg", "blend-left"],
      ["d1344.svg", "blend-right"],
    ],
  },
  {
    name: "Study Session",
    ingredients: "Green or oolong tea + fresh mint",
    description: "Long study blocks with calm focus.",
    color: "#c9d4b8",
    art: [
      ["1fbaa.svg", "blend-steam"],
      ["bbfe1.svg", "blend-handle"],
      ["ef049.svg", "blend-cup"],
      ["cbb5a.svg", "blend-right"],
    ],
  },
  {
    name: "Cozy Cloud",
    ingredients: "Chamomile + lavender + honey",
    description: "Caffeine-free and soothing at night.",
    color: "#fcd8a2",
    art: [
      ["d69a5.svg", "blend-steam"],
      ["bce6e.svg", "blend-handle"],
      ["73f38.svg", "blend-cup"],
      ["71220.svg", "blend-right"],
      ["beaaf.svg", "blend-left"],
      ["52ca9.svg", "blend-flower"],
      ["29127.svg", "blend-drop"],
    ],
  },
  {
    name: "Gentle Digest",
    ingredients: "Peppermint + sliced ginger + lemon peel",
    description: "After heavy meals. Caffeine-free and zesty.",
    color: "#e4d3c2",
    art: [
      ["76ce3.svg", "teapot"],
      ["1d2bd.svg", "blend-left"],
      ["4188c.svg", "digest-lemon"],
      ["ad2b2.svg", "digest-back"],
      ["3af7f.svg", "digest-front"],
    ],
  },
  {
    name: "Warm Spice",
    ingredients: "Rooibos or black tea + cinnamon + cardamom + ginger",
    description: "A chai-style cup for rainy days.",
    color: "#fcd8a2",
    art: [
      ["a5416.svg", "blend-steam"],
      ["c0284.svg", "blend-handle"],
      ["7f7c2.svg", "blend-cup"],
      ["35b84.svg", "spice-left"],
      ["a9e9e.svg", "spice-left2"],
      ["2e797.svg", "spice-ginger"],
      ["910b3.svg", "spice-card1"],
      ["d9b33.svg", "spice-card2"],
    ],
  },
  {
    name: "Matcha Calm",
    ingredients: "Matcha + warm oat milk + a little honey",
    description: "A smooth latte for a calm afternoon.",
    color: "#c9d4b8",
    art: [
      ["483b0.svg", "whisk"],
      ["f22e2.svg", "bowl"],
      ["3eeac.svg", "blend-drop"],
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

function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const finished = step === questions.length;
  const choose = (choice: number) => {
    const next = [...answers];
    next[step] = choice;
    setAnswers(next);
    setTimeout(() => setStep((value) => value + 1), 180);
  };
  const reset = () => {
    setAnswers([]);
    setStep(0);
  };
  const result = answers.includes(3)
    ? "Chamomile"
    : answers[1] === 0
      ? "Black tea"
      : answers[2] === 1
        ? "Green tea"
        : "Oolong tea";

  return (
    <section id="quiz" className="quiz-section panel-wrap">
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
          <div className="quiz-result">
            <p className="eyebrow">YOUR TEA MATCH</p>
            <h3>{result}</h3>
            <p>A balanced match for your schedule, caffeine comfort, and favorite flavors.</p>
            <button className="option" onClick={reset}>
              Retake the quiz
            </button>
          </div>
        ) : (
          <fieldset>
            <legend>
              <span className="eyebrow">QUESTION {step + 1} OF 4</span>
              {questions[step].title}
            </legend>
            <div className="options">
              {questions[step].options.map((option, index) => (
                <button className="option" key={option} onClick={() => choose(index)}>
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
  const scrollToQuiz = () =>
    document.querySelector("#quiz")?.scrollIntoView({ behavior: "smooth" });
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top">
          <b>Tupas, Nina Isabelle C.</b>
          <span>Technical Writing Blog</span>
        </a>
        <img className="header-rule" src={`${A}59804.svg`} alt="" aria-hidden="true" />
        <nav aria-label="Main navigation">
          <a href="#types">Tea Types</a>
          <a href="#quiz">Quiz</a>
          <a href="#blends">Blends</a>
          <a href="#about">About</a>
        </nav>
        <button className="small-cta" onClick={scrollToQuiz}>
          take the 1-minute quiz
        </button>
      </header>

      <section id="top" className="hero">
        <div className="hero-leaves" aria-hidden="true">
          <img className="hero-leaf one" src={`${A}4bd65.svg`} alt="" />
          <img className="hero-leaf two" src={`${A}5d2f9.svg`} alt="" />
          <img className="hero-leaf three" src={`${A}94d83.svg`} alt="" />
        </div>
        <h1>Find your Tea Match</h1>
        <p>How to find the perfect tea leaves for your lifestyle</p>
        <button className="cream-cta" onClick={scrollToQuiz}>
          Take the 1-minute quiz
        </button>
      </section>
      <img className="hero-rule" src={`${A}c251d.svg`} alt="" aria-hidden="true" />

      <section id="about" className="intro content">
        <p className="eyebrow">A LITTLE LEAF, A DAILY RITUAL</p>
        <h2>A cup that fits your day.</h2>
        <div className="intro-columns">
          <p>
            A warm cup of tea is always my preferred way to start the day. Whether it’s a strong
            Earl Gray, a sunny Citrus and Green Tea, or a floral Rosebud blend, there is nothing
            like a perfect cup of tea to give yourself a boost before a busy fast-paced day to come.
            There is no wrong tea to have;
          </p>
          <p>
            Green, black, oolong, white, and Pu-erh teas all come from one plant,{" "}
            <i>Camellia sinensis.</i> Each type of tea differs in how the leaves are processed.
            Matcha is powdered green tea. Herbal and Floral teas such as chamomile and rooibos come
            from other plants with low caffeine content.
          </p>
        </div>
        <strong className="intro-summary">
          This guide helps you match a tea to your routine. Browse eight tea types, take the quiz,
          check the brew guide, and try a blend this week.
        </strong>
      </section>

      <Quiz />

      <section id="types" className="content">
        <p className="eyebrow">02 / GET TO KNOW YOUR LEAVES</p>
        <h2>Meet the tea types</h2>
        <p className="section-deck">
          Caffeine figures are typical ranges per 8 oz (240 ml) cup and vary by brand and steeping
          time.
        </p>
        <div className="tea-grid">
          {teaTypes.map((tea) => (
            <article className="tea-card" key={tea.name}>
              <div className="tea-arch" style={{ background: tea.color }}>
                <Artwork items={tea.art} />
              </div>
              <h3>{tea.name}</h3>
              <p>{tea.taste}</p>
              <strong>{tea.use}</strong>
              <p>
                Caffeine&nbsp; {tea.caffeine}
                <br />
                Water&nbsp; {tea.brew}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="blends" className="blends panel-wrap">
        <p className="eyebrow">04 / MIX UP YOUR ROUTINE</p>
        <h2>Six easy blends</h2>
        <p className="section-deck">
          Each blend uses ingredients from a local market. Start with about one teaspoon of tea per
          cup, then adjust to taste.
        </p>
        <div className="blend-grid">
          {blends.map((blend) => (
            <article className="blend-card" key={blend.name}>
              <div className="blend-arch" style={{ background: blend.color }}>
                <Artwork items={blend.art} />
              </div>
              <h3>{blend.name}</h3>
              <strong>{blend.ingredients}</strong>
              <p>{blend.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="tips content">
        <p className="eyebrow">05 / SMALL CHANGES, BETTER TEA</p>
        <h2>Mistakes to avoid</h2>
        <div className="tip-grid">
          <article>
            <h3>Common mistakes</h3>
            <strong>Boiling water on delicate tea.</strong>
            <p>Green and white teas turn bitter when the water is too hot.</p>
            <strong>Steeping too long.</strong>
            <p>Set a timer. Strong tea is not always better tea.</p>
            <strong>Choosing by packaging.</strong>
            <p>Pick by your daily need and flavor preference.</p>
          </article>
          <article>
            <h3>Quick FAQ</h3>
            <strong>Is herbal tea “real” tea?</strong>
            <p>
              No. It is an infusion of herbs, flowers, or spices, so it is naturally free of
              caffeine.
            </p>
            <strong>Loose leaf or tea bags?</strong>
            <p>Loose leaf often tastes fuller. A good tea bag is fine for busy days.</p>
          </article>
        </div>
      </section>

      <section className="closing panel-wrap">
        <h2>Match the caffeine to your schedule.</h2>
        <p>
          Your best tea is the one that fits your schedule, your caffeine comfort, and your taste.
          Buy one small pack from your quiz result, brew it a few ways, and note what you like.
        </p>
        <button className="cream-cta" onClick={scrollToQuiz}>
          Retake the quiz
        </button>
      </section>

      <section className="sources content">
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

      <footer className="panel-wrap">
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
