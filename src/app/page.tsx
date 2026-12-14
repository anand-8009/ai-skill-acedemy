"use client";

import { FormEvent, useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

const courses = [
  { number: "01", icon: "✳", title: "AI Tools Mastery", text: "Make ChatGPT, Gemini, Claude and 20+ tools part of your everyday workflow.", tag: "ALL LEVELS", tone: "peach" },
  { number: "02", icon: "⌘", title: "AI for Students", text: "Research smarter, study with focus and turn your ideas into standout projects.", tag: "STUDENT FAVOURITE", tone: "lilac" },
  { number: "03", icon: "◉", title: "Create with AI", text: "Make scroll-stopping visuals, videos and content with the latest creative tools.", tag: "HANDS-ON", tone: "mint" },
  { number: "04", icon: "⌁", title: "AI for Work & Business", text: "Automate the busywork and build smarter systems for your career or business.", tag: "CAREER READY", tone: "yellow" },
];

function Sparkle({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`sparkle ${className}`}>✳</span>;
}

export default function Home() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function enroll(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!auth || !db) {
      setStatus("Enrollment opens soon. Please leave your details and our team will be in touch.");
      return;
    }
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim().toLowerCase();
    const password = String(data.get("password") || "");
    setBusy(true);
    setStatus("");
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(credential.user, { displayName: name });
      await setDoc(doc(db, "enrollments", credential.user.uid), {
        name,
        email,
        interest: String(data.get("interest") || "AI Tools Mastery"),
        createdAt: serverTimestamp(),
      });
      setStatus("You’re on the list! We’ll be in touch with your next steps.");
      event.currentTarget.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <div className="announcement"><Sparkle /> Varanasi’s home for practical AI learning <span className="announcement-dot">✦</span> New batches opening soon</div>
      <header className="nav wrap">
        <a className="brand" href="#home" aria-label="AI Skill Academy home"><span className="brand-mark"><Sparkle /></span><span>AI Skill<br/><b>Academy</b></span></a>
        <nav className="nav-links"><a href="#courses">Courses</a><a href="#approach">Our approach</a><a href="#about">About us</a></nav>
        <button className="nav-cta" onClick={() => setOpen(true)}>Explore a course <span>↗</span></button>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot"/> MADE FOR WHAT’S NEXT · VARANASI, INDIA</div>
          <h1>Make AI your<br/>new <span className="highlight">superpower<Sparkle className="headline-sparkle"/></span></h1>
          <p className="hero-lede">Learn the tools changing everything. Build skills that actually matter. Start right here in Varanasi.</p>
          <div className="hero-actions"><button className="button button-dark" onClick={() => setOpen(true)}>Find your course <span>↗</span></button><a className="play-link" href="#approach"><span className="play-icon">▶</span> See how we teach</a></div>
          <div className="social-proof"><div className="avatar-stack"><span>R</span><span>A</span><span>S</span><span>+</span></div><div><div className="stars">★★★★★</div><p>Curious minds, building what’s next</p></div></div>
        </div>
        <div className="hero-art" aria-label="Illustration of a student exploring artificial intelligence">
          <div className="art-grid"/><div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="sun-disc"/><div className="hero-note note-top"><span className="note-icon">✦</span><span><b>Learn by doing</b><small>Real projects. Real skills.</small></span></div>
          <div className="hero-note note-bottom"><span className="note-icon note-purple">↗</span><span><b>Your AI era starts here</b><small>One skill at a time.</small></span></div>
          <div className="person"><div className="hair"/><div className="head"><div className="face-eye eye-left"/><div className="face-eye eye-right"/><div className="smile"/></div><div className="neck"/><div className="body"><div className="shirt-seam"/></div><div className="arm arm-left"/><div className="arm arm-right"/><div className="laptop"><span>✳</span></div></div>
          <span className="floating-star star-a">✳</span><span className="floating-star star-b">✦</span><span className="floating-star star-c">✧</span><div className="art-caption">A little curiosity<br/>goes a long way.</div>
        </div>
        <a className="scroll-cue" href="#courses"><span>↓</span> SCROLL TO EXPLORE</a>
      </section>

      <section className="ticker" aria-label="Our promise"><div className="ticker-track"><span>LESS SCROLLING, MORE CREATING</span><Sparkle/><span>AI THAT WORKS FOR YOU</span><Sparkle/><span>YOUR IDEAS, SUPERCHARGED</span><Sparkle/><span>LESS SCROLLING, MORE CREATING</span><Sparkle/><span>AI THAT WORKS FOR YOU</span><Sparkle/></div></section>

      <section className="courses-section section wrap" id="courses">
        <div className="section-heading"><div><div className="eyebrow">YOUR NEXT SKILL STARTS HERE</div><h2>Find your kind<br/>of <span className="serif-accent">AI.</span></h2></div><p>Big ideas, made practical. Pick a path that fits where you’re going — we’ll help you get there.</p></div>
        <div className="course-grid">{courses.map((course) => <article className={`course-card ${course.tone}`} key={course.number}><div className="card-top"><span className="course-icon">{course.icon}</span><span className="course-number">{course.number} / 04</span></div><div><span className="course-tag">{course.tag}</span><h3>{course.title}</h3><p>{course.text}</p></div><button className="card-link" onClick={() => setOpen(true)} aria-label={`Explore ${course.title}`}>↗</button></article>)}</div>
        <div className="courses-foot"><span>NOT SURE WHERE TO START?</span><button onClick={() => setOpen(true)}>Let’s find your fit <span>↗</span></button></div>
      </section>

      <section className="approach-section" id="approach"><div className="approach-inner wrap"><div className="approach-visual"><div className="approach-card"><span className="approach-stamp">LEARN<br/>BY DOING</span><span className="big-asterisk">✳</span><div className="mini-window"><div className="window-bar"><i/><i/><i/></div><div className="window-lines"><span/><span/><span/><span/></div><div className="window-spark">✦</div></div><span className="visual-caption">Curiosity looks good on you.</span></div></div><div className="approach-copy"><div className="eyebrow">NO GATEKEEPING. JUST GOOD TEACHING.</div><h2>AI can feel like a lot.<br/><span className="serif-accent">We make it click.</span></h2><p>Forget the jargon and the endless tutorials. Get hands-on with the tools, make things you’re proud of, and learn alongside people figuring it out too.</p><div className="approach-points"><div><span>01</span><p><b>Learn it, then use it</b><small>Every lesson puts a real tool in your hands.</small></p></div><div><span>02</span><p><b>Build something real</b><small>Leave with work you can show the world.</small></p></div><div><span>03</span><p><b>Grow at your pace</b><small>Beginner-friendly, always. No tech background needed.</small></p></div></div><button className="button button-light" onClick={() => setOpen(true)}>Come learn with us <span>↗</span></button></div></div></section>

      <section className="audience-section section wrap" id="about"><div className="eyebrow">WHEREVER YOU’RE STARTING FROM</div><h2>There’s a place for you<br/>in the <span className="serif-accent">AI conversation.</span></h2><div className="audience-row"><div><span>✳</span><b>Students</b><small>Study smarter. Make<br/>your next project shine.</small></div><div><span>◒</span><b>Creators</b><small>Make more of what<br/>you imagine.</small></div><div><span>⌁</span><b>Professionals</b><small>Bring new skills to<br/>the work you do.</small></div><div><span>↗</span><b>Entrepreneurs</b><small>Put good ideas<br/>into motion.</small></div></div><div className="final-cta"><div><span className="eyebrow">YOUR NEXT CHAPTER IS JUST A CLICK AWAY</span><h2>Ready when <i>you</i> are.</h2><p>Come curious. Leave capable. Let’s make something with AI.</p></div><button className="button button-dark" onClick={() => setOpen(true)}>Get started <span>↗</span></button><Sparkle className="cta-sparkle"/></div></section>

      <footer className="footer"><div className="footer-inner wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Sparkle /></span><span>AI Skill<br/><b>Academy</b></span></a><p>Good things happen when you stay curious.<br/><span>Made with ☀ in Varanasi, India.</span></p><div className="footer-links"><a href="#courses">Courses</a><a href="#approach">Our approach</a><a href="mailto:hello@aiskillacademy.in">Say hello ↗</a></div></div><div className="copyright wrap"><span>© 2026 AI Skill Academy</span><span>LEARN A LITTLE. BUILD A LOT.</span></div></footer>

      {open && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}><section className="enroll-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={() => {setOpen(false); setStatus("");}} aria-label="Close">×</button><div className="eyebrow">LET’S GET YOU STARTED</div><h2 id="modal-title">Your AI era<br/><span className="serif-accent">starts here.</span></h2><p>Tell us a little about yourself and we’ll help you find your first step.</p><form onSubmit={enroll}><label>Your name<input required name="name" placeholder="What should we call you?" autoComplete="name"/></label><label>Email address<input required type="email" name="email" placeholder="you@example.com" autoComplete="email"/></label><label>Choose a starting point<select name="interest"><option>AI Tools Mastery</option><option>AI for Students</option><option>Create with AI</option><option>AI for Work & Business</option></select></label><label>Create a password<input required type="password" name="password" minLength={6} placeholder="At least 6 characters" autoComplete="new-password"/></label><button className="button button-dark modal-submit" disabled={busy}>{busy ? "Saving your place…" : "Join the academy ↗"}</button>{status && <p className="form-status" role="status">{status}</p>}</form><small className="modal-note">Your details stay with us. Always.</small></section></div>}
    </main>
  );
}
