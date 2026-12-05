
import Image from "next/image";
import { ArrowDownRight, Leaf, Sun, Sparkles } from "lucide-react";


import "./BrandExperience.css";
import BrandExperienceMotion from "./BrandExperienceMotion";

const rituals = [
  {
    number: "01",
    label: "ROOTED IN NATURE",
    description: "Inspired by the colors, textures and goodness of real fruit.",
    Icon: Leaf,
  },
  {
    number: "02",
    label: "MADE FOR YOUR MOMENT",
    description: "A fresh little pause in the middle of your everyday.",
    Icon: Sun,
  },
  {
    number: "03",
    label: "BOLD BY NATURE",
    description: "Distinctive flavors that make every sip feel different.",
    Icon: Sparkles,
  },
];

export default function BrandExperience() {
  return (
    <section
      className="experience-section"
      id="experience"
    >
      <BrandExperienceMotion />
      <div className="experience-container">
        <div className="brand-experience-topline">
          <span>THE FRESCO EXPERIENCE</span>
          <span>MORE THAN A MOMENT. A WAY OF LIFE.</span>
        </div>

        <div className="experience-layout">
          <div className="experience-copy-column">
            <span className="brand-experience-eyebrow">
              FIND YOUR FRESH
            </span>

            <h2 className="experience-heading">
              A LITTLE MORE
              <br />
              NATURAL.
              <br />
              <span>A LOT MORE YOU.</span>
            </h2>

            <p className="experience-copy">
              FRESCO is more than a flavor. It is a fresh
              perspective on the little moments that make
              your day feel brighter.
            </p>

            <a href="#collection" className="experience-link">
              FIND YOUR FLAVOR
              <ArrowDownRight size={19} />
            </a>

            <div className="experience-rituals">
              {rituals.map(({ number, label, description, Icon }) => (
                <div className="experience-ritual" key={number}>
                  <div className="experience-ritual-icon">
                    <Icon size={19} strokeWidth={1.5} />
                  </div>

                  <div className="experience-ritual-text">
                    <span>{number} / {label}</span>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="experience-visual">
            <div className="experience-visual-backdrop" />

            <div className="experience-orbit experience-orbit-one" />
            <div className="experience-orbit experience-orbit-two" />

            <div className="experience-visual-main">
              <Image
                src="/images/hero-pomegranate.webp"
                alt="FRESCO pomegranate juice"
                fill
                sizes="(max-width: 700px) 85vw, 48vw"
                className="experience-image"
              />
            </div>

            <div className="experience-visual-secondary">
              <Image
                src="/images/hero-green-transparent.webp"
                alt="FRESCO green blend juice"
                fill
                sizes="(max-width: 700px) 40vw, 20vw"
                className="experience-image"
              />
            </div>

            <span className="experience-visual-caption">
              A FRESHER WAY TO SEE THE EVERYDAY
            </span>

            <span className="experience-visual-index">
              F / 05
            </span>
          </div>
        </div>

        <div className="experience-bottomline">
          <span>PURE BY NATURE. BOLD BY FLAVOR.</span>
          <span>TAKE A FRESHER TURN <ArrowDownRight size={15} /></span>
        </div>
      </div>
    </section>
  );
}
