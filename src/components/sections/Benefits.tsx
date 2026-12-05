
import {
  ArrowDownRight,
  Droplets,
  Leaf,
  Heart,
} from "lucide-react";

import "./Benefits.css";
import BenefitsAnimation from "./BenefitsAnimation";

const benefits = [
  {
    number: "01",
    title: "Real Ingredients",
    description:
      "Made with carefully selected fruits and ingredients. Nothing unnecessary, just the good stuff.",
    detail: "NATURE, UNFILTERED",
    Icon: Leaf,
  },
  {
    number: "02",
    title: "Cold Pressed",
    description:
      "A gentle extraction process designed to preserve the fresh character of every ingredient.",
    detail: "FRESHNESS IN EVERY DROP",
    Icon: Droplets,
  },
  {
    number: "03",
    title: "Feel The Good",
    description:
      "A vibrant everyday choice that brings real fruit flavor into your daily routine.",
    detail: "A FRESHER DAILY RITUAL",
    Icon: Heart,
  },
];

export default function Benefits() {
  return (
    <section className="benefits-section" id="benefits">
      <div className="benefits-stage">
        <div className="benefits-glow benefits-glow-one" />
        <div className="benefits-glow benefits-glow-two" />

        <div className="benefits-topline">
          <span>THE FRESCO DIFFERENCE</span>
          <span>GOODNESS, IN ITS PUREST FORM</span>
        </div>

        <div className="benefits-content">
          <div className="benefits-copy">
            <span className="benefits-kicker">
              MORE THAN JUST JUICE
            </span>

            <h2 className="benefits-heading">
              GOODNESS
              <br />
              YOU CAN <span>FEEL.</span>
            </h2>

            <p className="benefits-intro">
              Every bottle starts with nature. Thoughtfully made
              to bring you closer to the things that matter.
            </p>
          </div>

          <div className="benefits-grid">
            {benefits.map(({ number, title, description, detail, Icon }) => (
              <article className="benefit-card" key={number}>
                <div className="benefit-card-top">
                  <span className="benefit-number">{number}</span>
                  <span className="benefit-icon">
                    <Icon size={25} strokeWidth={1.5} />
                  </span>
                </div>

                <div className="benefit-card-content">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>

                <div className="benefit-card-bottom">
                  <span>{detail}</span>
                  <ArrowDownRight size={19} strokeWidth={1.5} />
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="benefits-footer">
          <span>PURE BY NATURE. BOLD BY FLAVOR.</span>
          <span className="benefits-scroll">
            KEEP DISCOVERING
            <ArrowDownRight size={15} />
          </span>
        </div>
      </div>
      <BenefitsAnimation />
    </section>
  );
}
