import { ArrowDown, ArrowRight, ArrowUpRight, Image, Sparkles, WandSparkles } from "lucide-react";
import { Link } from "react-router-dom";

const samples = [
  { className: "art art-orbit", label: "A quiet place in space", category: "DIGITAL ART", symbol: "◉" },
  { className: "art art-flower", label: "Flowers from another world", category: "PHOTOGRAPHY", symbol: "✿" },
  { className: "art art-desert", label: "Somewhere in the desert", category: "3D RENDER", symbol: "☼" },
  { className: "art art-wave", label: "The shape of a dream", category: "ILLUSTRATION", symbol: "〰" },
];

const steps = [
  { number: "01", title: "Describe your idea", text: "Write a prompt with the scene, feeling, colors, and details you imagine." },
  { number: "02", title: "Let the magic happen", text: "Our image model turns your words into a unique piece of artwork." },
  { number: "03", title: "Save and share", text: "Download your creation and bring your next big idea to life." },
];

const testimonials = [
  { quote: "I can finally get the exact visual I had in my head. It feels like having a creative studio on my desk.", name: "Maya R.", role: "Independent designer", initials: "MR" },
  { quote: "From rough idea to a beautiful concept in seconds. Imagify has become part of my everyday workflow.", name: "Leo K.", role: "Digital artist", initials: "LK" },
  { quote: "It makes experimenting fun again. The results are surprising, expressive, and genuinely useful.", name: "Amara J.", role: "Creative director", initials: "AJ" },
];

export default function Home() {
  return (
    <>
      <section className="hero section-wrap">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR IMAGINATION, UNLOCKED</span>
          <h1>Dream it.<br /><span className="gradient-text">See it.</span></h1>
          <p className="hero-lede">Turn a few words into images that feel like they came straight from your imagination.</p>
          <div className="hero-actions">
            <Link to="/create" className="button button-primary">Create your image <ArrowRight size={17} /></Link>
            <a className="text-link" href="#how-it-works">How it works <ArrowDown size={14} /></a>
          </div>
          <div className="hero-proof"><div className="avatar-stack"><span>M</span><span>A</span><span>J</span><span>+</span></div><span>Made for curious minds everywhere</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract generated art preview">
          <div className="hero-art-glow" />
          <div className="hero-art-frame">
            <div className="hero-sky"><span className="hero-moon" /><span className="hero-star star-one">✦</span><span className="hero-star star-two">✧</span><span className="hero-star star-three">·</span><span className="hero-orbit" /></div>
            <div className="hero-mountain mountain-back" /><div className="hero-mountain mountain-front" />
            <div className="art-caption"><span><span className="caption-dot" /> MADE WITH IMAGIFY</span><span>01 — 04</span></div>
          </div>
          <div className="floating-note"><Sparkles size={16} /><span><b>One prompt.</b><br />Endless possibilities.</span></div>
          <span className="hero-side-label">A little wonder, generated.</span>
        </div>
      </section>

      <section className="gallery-section section-wrap">
        <div className="section-heading gallery-heading">
          <div><span className="eyebrow">A WORLD OF POSSIBILITY</span><h2>Ideas look good on you.</h2></div>
          <p>Every image begins with a thought. Here are a few places yours could go.</p>
        </div>
        <div className="gallery-grid">
          {samples.map((sample, index) => (
            <article className={`gallery-card ${sample.className}`} key={sample.label}>
              <div className="gallery-symbol">{sample.symbol}</div>
              <div className="gallery-overlay"><span>{sample.category}</span><div><h3>{sample.label}</h3><span className="gallery-index">0{index + 1} <ArrowUpRight size={15} /></span></div></div>
            </article>
          ))}
        </div>
      </section>

      <section className="steps-section" id="how-it-works">
        <div className="section-wrap">
          <div className="section-heading centered"><span className="eyebrow">THREE STEPS. ZERO LIMITS.</span><h2>From thought to <span className="gradient-text">wow.</span></h2><p>No complicated tools. Just you, an idea, and a little bit of magic.</p></div>
          <div className="steps-grid">{steps.map((step) => <article className="step-card" key={step.number}><span className="step-number">{step.number}</span><div className="step-icon"><WandSparkles size={21} /></div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
        </div>
      </section>

      <section className="manifesto section-wrap">
        <div className="manifesto-art"><div className="manifesto-orb" /><div className="manifesto-ring ring-one" /><div className="manifesto-ring ring-two" /><span className="manifesto-spark">✦</span><span className="manifesto-spark spark-small">✧</span></div>
        <div className="manifesto-copy"><span className="eyebrow">MADE FOR THE WHAT-IFS</span><h2>Creativity isn't a destination. It's a way of seeing.</h2><p>Imagify helps you explore the ideas that keep you curious. Start with a sentence, follow the spark, and see where your imagination takes you.</p><Link to="/create" className="text-link text-link-bright">Find out what you can make <ArrowRight size={15} /></Link></div>
      </section>

      <section className="testimonial-section section-wrap">
        <div className="section-heading centered"><span className="eyebrow">KIND WORDS, REAL PEOPLE</span><h2>Creative minds, <span className="gradient-text">meet Imagify.</span></h2></div>
        <div className="testimonial-grid">{testimonials.map((item) => <article className="testimonial-card" key={item.name}><div className="stars" aria-label="5 out of 5 stars">★★★★★</div><p>“{item.quote}”</p><div className="testimonial-person"><span className="person-avatar">{item.initials}</span><span><b>{item.name}</b><small>{item.role}</small></span></div></article>)}</div>
      </section>

      <section className="cta-section section-wrap">
        <div className="cta-glow" /><div className="cta-icon"><Image size={21} /></div><span className="eyebrow">YOUR NEXT IDEA IS WAITING</span><h2>What will you <span className="gradient-text">imagine?</span></h2><p>Five free credits are waiting. No pressure, just possibility.</p><Link to="/create" className="button button-primary">Start creating <ArrowRight size={17} /></Link>
      </section>
    </>
  );
}
