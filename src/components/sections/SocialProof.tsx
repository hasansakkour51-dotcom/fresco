import { Star } from "lucide-react";
import "./SocialProof.css";

const partners = ["FIELD & FERN", "THE GOOD MARKET", "ORGANIC DAILY", "WELLSPRING", "NOURISH JOURNAL"];
const reviews = [
  { name: "MAYA R.", detail: "POMEGRANATE", quote: "Bright, tangy and genuinely refreshing. It tastes like the fruit is doing all the talking." },
  { name: "JAMES T.", detail: "CITRUS", quote: "The citrus blend has become my afternoon reset. Clean flavor without feeling too sweet." },
  { name: "LENA K.", detail: "GREEN BLEND", quote: "Cucumber and mint are such a good combination. Crisp, light and easy to come back to." },
];

export default function SocialProof() {
  return (
    <section className="social-proof-section" aria-labelledby="social-proof-title">
      <div className="social-proof-container">
        <div className="stockist-bar">
<<<<<<< HEAD
          
          <div className="stockist-logos" aria-label="Concept retail and editorial partners">
            {partners.map((partner) => <span key={partner}>{partner}</span>)}
          </div>
=======
          <span className="social-proof-kicker">GOOD COMPANY, GOOD TASTE</span>
          <div className="stockist-logos" aria-label="Concept retail and editorial partners">
            {partners.map((partner) => <span key={partner}>{partner}</span>)}
          </div>
          <p className="social-proof-disclaimer">Fictional partner names used for this portfolio concept.</p>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
        </div>
        <header className="reviews-heading">
          <div><h2 id="social-proof-title">A fresh take.<br /><em>Word gets around.</em></h2></div>
          <p>Three blends, plenty of ways to find your favorite. Here’s what our sample tasting panel had to say.</p>
        </header>
        <div className="review-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="review-stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={13} fill="currentColor" />)}</div>
              <blockquote>“{review.quote}”</blockquote>
              <div className="review-author"><span className="review-avatar">{review.name.charAt(0)}</span><div><strong>{review.name}</strong><span>{review.detail} · SAMPLE REVIEW</span></div></div>
            </article>
          ))}
        </div>
<<<<<<< HEAD
=======
        <p className="social-proof-disclaimer social-proof-bottom-note">Illustrative testimonials and ratings created for the FRESCO showcase — not verified customer reviews.</p>
>>>>>>> 6e7ddd93cbc64057bf904c11de995835a6c55005
      </div>
    </section>
  );
}
