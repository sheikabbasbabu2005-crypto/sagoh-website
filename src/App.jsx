import React, { useEffect, useRef, useState } from "react";
import { useLocation, Link, NavLink, Routes, Route } from "react-router-dom";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring
} from "framer-motion";

import {
  ArrowRight,
  BookOpen,
  Heart,
  HandHeart,
  Users,
  Menu,
  X,
  Sprout,
  GraduationCap,
  Mail,
  Instagram,
  Linkedin,
  Youtube,
  Globe2,
  ChevronDown,
ShieldCheck
} from "lucide-react";

// APP
export default function App() {
  const location = useLocation();

  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <>
      <CustomCursor />
      <Header />
      <AnimatedRoutes />
      <Footer />
    </>
  );
}

// FOUR PILLARS
const pillars = [
  {
    title: "Give",
    tamil: "கொடுப்போம்",
    line: "A little given. A life touched.",
    body: "Share what you can to support someone who needs it. Even a small contribution can bring hope and practical help.",
    icon: Heart
  },
  {
    title: "Teach",
    tamil: "கற்பிப்போம்",
    line: "Share knowledge. Shape tomorrow.",
    body: "Share your knowledge, experience and skills to empower others. What we know can change what someone else becomes.",
    icon: BookOpen
  },
  {
    title: "Support",
    tamil: "ஆதரிப்போம்",
    line: "Be there. Make it matter.",
    body: "Be there for people through time, effort and meaningful action. Sometimes being present is the most meaningful thing you can do.",
    icon: HandHeart
  },
  {
    title: "Connect",
    tamil: "இணைப்போம்",
    line: "Together, we go further.",
    body: "Bring people together around opportunities to create positive change. Strong communities begin with people coming together.",
    icon: Users
  }
];

// CUSTOM CURSOR
function CustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, {
    stiffness: 180,
    damping: 24
  });

  const springY = useSpring(mouseY, {
    stiffness: 180,
    damping: 24
  });

  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);
    };

    const checkHover = (event) => {
      setHovering(
        !!event.target.closest(
          "a, button, .pillar-card, .text-link"
        )
      );
    };

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", checkHover);

    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", checkHover);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="custom-cursor"
      style={{
        x: springX,
        y: springY,
        opacity: visible ? 1 : 0
      }}
      animate={{
        scale: hovering ? 1.8 : 1
      }}
      transition={{
        duration: 0.25,
        ease: "easeOut"
      }}
    />
  );
}

// IMPACT COUNTER
function ImpactCounter({ value, suffix = "", label }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);

  useEffect(() => {
    const element = counterRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const duration = 1600;
        const start = performance.now();

        function animate(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);

          setCount(Math.floor(eased * value));

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        }

        requestAnimationFrame(animate);
        observer.disconnect();
      }
    }, { threshold: 0.5 });

    observer.observe(element);

    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="impact-counter" ref={counterRef}>
      <div className="impact-number">
        {count}{suffix}
      </div>
      <p>{label}</p>
    </div>
  );
}

// HEADER
function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "/"],
    ["About Us", "/about"],
    ["Our Impact", "/impact"],
    ["Get Involved", "/get-involved"]
  ];

  return (
    <header className="header">
      <Link
        to="/"
        className="brand"
        onClick={() => setOpen(false)}
      >
        <span className="brand-mark">
          <Sprout size={29} />
        </span>

        <span>
          <strong>SAGOH</strong>
          <small>A little good. A lasting impact.</small>
        </span>
      </Link>

      <button
        className="menu-toggle"
        aria-label="Toggle navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? "nav nav-open" : "nav"}>
        {links.map(([label, path]) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            onClick={() => setOpen(false)}
          >
            {label}
          </NavLink>
        ))}

        <Link
          className="nav-cta"
          to="/get-involved"
          onClick={() => setOpen(false)}
        >
          Be Part of the Journey <ArrowRight size={16} />
        </Link>
      </nav>
    </header>
  );
}

// FOOTER
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <Link to="/" className="footer-brand">
          SAGOH
          <span>A little good. A lasting impact.</span>
        </Link>

        <p>Technology for good. Humanity at heart.</p>

        <div className="socials">
          <a href="mailto:hello@sagoh.org" aria-label="Email">
            <Mail />
          </a>
          <a href="https://instagram.com" aria-label="Instagram">
            <Instagram />
          </a>
          <a href="https://linkedin.com" aria-label="LinkedIn">
            <Linkedin />
          </a>
          <a href="https://youtube.com" aria-label="YouTube">
            <Youtube />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 SAGOH. All rights reserved.</span>
        <span>Making generosity a way of life.</span>
      </div>
    </footer>
  );
}

// PAGE INTRO
function PageIntro({ eyebrow, title, accent, text }) {
  return (
    <section className="page-intro">
      <span className="eyebrow">{eyebrow}</span>
      <h1>
        {title} <em>{accent}</em>
      </h1>
      <p>{text}</p>
    </section>
  );
}

// HOME PAGE
function Home() {
  return (
    <>
      <div className="launch-banner">
        <span className="launch-dot"></span>
        <p>
          Something meaningful is taking shape.
          <strong> Be part of the SAGOH journey.</strong>
        </p>
        <Link to="/get-involved">
          Discover more <ArrowRight size={14} />
        </Link>
      </div>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">A PURPOSE-LED MOVEMENT</span>

          <h1>
            The world doesn't need more spectators.
            <em> It needs more people who care.</em>
          </h1>

          <p>
            At SAGOH, we believe doing good should be easier,
            more accessible and more connected. We are building
            a community where people come together to give,
            share, teach and make a meaningful difference.
          </p>

          <div className="actions">
            <Link className="button primary" to="/get-involved">
              Join the Movement <ArrowRight size={17} />
            </Link>

            <Link className="button secondary" to="/about">
              Discover Our Purpose
            </Link>
          </div>

          <div className="hero-note">
            “Because the greatest impact we make is the
            difference we create in someone else's life.”
          </div>
        </div>

        <div className="hero-image-wrap">
          <img
            src="/images/teacher-students.jpg"
            alt="An Indian teacher helping schoolgirls learn together"
          />
          <div className="image-caption">
            Learning grows when we share.
          </div>
        </div>
      </section>

      <section className="impact-strip section-pad">
        <div className="impact-strip-heading scroll-reveal">
          <span className="eyebrow">OUR PURPOSE</span>
          <h2>
            Small actions. <em>Lasting change.</em>
          </h2>
          <p>
            Every act of kindness creates a connection.
            Every connection opens a possibility.
          </p>
        </div>

        <div className="impact-counter-grid">
          <ImpactCounter value={4} label="Pillars of action" />
          <ImpactCounter value={1} label="Shared purpose" />

          <div className="impact-counter">
            <div className="impact-number">∞</div>
            <p>Ways to make a difference</p>
          </div>
        </div>
      </section>

      <section className="pillars section-pad">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR FOUR PILLARS</span>
            <h2>
              Four ways to turn <em>care into action.</em>
            </h2>
          </div>

          <p>
            SAGOH brings people together through four simple,
            meaningful ways to participate.
          </p>
        </div>

        <div className="pillar-grid">
          {pillars.map((p, i) => (
            <motion.article
              className="pillar-card"
              key={p.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="card-meta">
                <span>0{i + 1} / SAGOH</span>
                <span className="tamil">{p.tamil}</span>
              </div>

              <div className="pillar-icon">
                <p.icon size={27} />
              </div>

              <h3>
                {p.title}<i>.</i>
              </h3>

              <h4>{p.line}</h4>
              <p>{p.body}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="journey-section scroll-reveal">
        <div className="journey-content scroll-reveal">
          <span className="eyebrow">THE JOURNEY BEGINS</span>

          <h2>
            Good things happen when
            <em> we come together.</em>
          </h2>

          <p>
            SAGOH is taking shape with a simple belief:
            everyone has something meaningful to give.
            We're creating a space where generosity,
            knowledge and human connection can grow together.
          </p>

          <Link className="button gold" to="/get-involved">
            Join Our Journey <ArrowRight size={17} />
          </Link>
        </div>

        <div className="journey-decoration scroll-reveal delay-two">
          <span>GIVE</span>
          <span>TEACH</span>
          <span>SUPPORT</span>
          <span>CONNECT</span>
        </div>
      </section>

      <section className="home-story section-pad scroll-reveal">
        <img
          src="/images/teacher-students.jpg"
          alt="Teacher and students sharing a learning moment"
        />

        <div>
          <span className="eyebrow">ABOUT SAGOH</span>
          <h2>Technology meets humanity.</h2>
          <h3>
            Together, we make giving back a part of everyday life.
          </h3>

          <p>
            SAGOH is a purpose-led social impact movement
            powered by technology and driven by humanity.
            We bring people, possibilities and purpose together
            to create meaningful connections that turn good
            intentions into real-world impact.
          </p>

          <Link className="text-link" to="/about">
            Discover our story <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="closing-band">
        <p>
          A little good. <em>A lasting impact.</em>
        </p>

        <Link className="button gold" to="/get-involved">
          Be Part of the Journey <ArrowRight size={17} />
        </Link>
      </section>
    </>
  );
}

// ABOUT PAGE
function About() {
  return (
    <>
      <PageIntro
        eyebrow="ABOUT SAGOH"
        title="A culture of"
        accent="giving back."
        text="We believe humanity grows stronger when we give more than we take. SAGOH exists to bring people, possibilities and purpose together."
      />

      <section className="split-section section-pad">
        <img
          src="/images/teacher-students.jpg"
          alt="Teacher guiding students in a shared learning activity"
        />

        <div>
          <span className="eyebrow">WHY WE EXIST</span>
          <h2>
            What if doing good became part of everyday life?
          </h2>

          <p>
            The world is full of people who want to make a
            difference. Some have resources to share. Some
            have knowledge to pass on. Some have time to give.
            And some simply need someone to believe in them.
          </p>

          <p>
            Yet meaningful opportunities to connect these people
            are often scattered, inaccessible or difficult to
            discover. SAGOH was born from a simple thought:
            what if we could bring people, possibilities and
            purpose together?
          </p>
        </div>
      </section>

      <section className="beliefs section-pad">
        <span className="eyebrow">WHAT WE BELIEVE</span>

        <h2>
          Small acts. Shared purpose. <em>Lasting change.</em>
        </h2>

        <div className="belief-grid">
          <article>
            <h3>Giving should be accessible.</h3>
            <p>
              Everyone should have an opportunity to contribute,
              regardless of how much they have.
            </p>
          </article>

          <article>
            <h3>Knowledge should be shared.</h3>
            <p>
              What we know can change what someone else becomes.
            </p>
          </article>

          <article>
            <h3>Kindness should create action.</h3>
            <p>
              Good intentions matter, but meaningful action
              creates lasting change.
            </p>
          </article>

          <article>
            <h3>Impact should be collective.</h3>
            <p>
              When individuals come together, small contributions
              can create extraordinary outcomes.
            </p>
          </article>
        </div>
      </section>

      <section className="vision-mission">
        <article>
          <span className="eyebrow">OUR VISION</span>
          <h2>
            A world united through shared aspirations,
            human oneness, and technology-enabled compassion.
          </h2>
        </article>

        <article>
          <span className="eyebrow">OUR MISSION</span>
          <h2>
            To connect people, inspire giving, promote health
            and growth, and build trusted communities that
            create meaningful social impact together.
          </h2>
        </article>

<section className="about-transparency section-pad">
  <div className="transparency-content">
    <span className="tamil">OUR COMMITMENT</span>

    <p className="eyebrow">TRANSPARENCY & TRUST</p>

    <h2>
      Every contribution.
      <br />
      <span>Directly to the people who need it.</span>
    </h2>

    <p className="transparency-description">
      At SAGOH, transparency matters. Contributions are made directly
      by the contributor to the intended recipient. SAGOH does not
      collect, receive, hold, or process these payments.
    </p>

    <div className="transparency-flow">
      <div className="flow-step">
        <span>01</span>
        <h3>Contributor</h3>
        <p>You choose to support someone.</p>
      </div>

      <div className="flow-arrow">→</div>

      <div className="flow-step">
        <span>02</span>
        <h3>Direct Transaction</h3>
        <p>The contribution goes directly to the intended recipient.</p>
      </div>

      <div className="flow-arrow">→</div>

      <div className="flow-step">
        <span>03</span>
        <h3>Recipient</h3>
        <p>The intended person receives the contribution directly.</p>
      </div>
    </div>

    <p className="transparency-note">
      No payment processing through SAGOH. No commission deducted by
      SAGOH. Just a direct connection between the contributor and
      the recipient.
    </p>
  </div>
</section>

      </section>
    </>
  );
}

// IMPACT PAGE
function Impact() {
  return (
    <>
      <PageIntro
        eyebrow="OUR IMPACT"
        title="Imagine what we could"
        accent="achieve together."
        text="Every contribution has a story. Every connection has a possibility. Every action has the potential to create a ripple effect."
      />

      <section className="impact-feature section-pad">
        <img
          src="/images/teacher-students.jpg"
          alt="Indian teacher and schoolgirls learning together"
        />

        <div>
          <span className="eyebrow">
            THE CHANGE WE HOPE TO ENABLE
          </span>

          <h2>
            Opportunity grows when people show up for one another.
          </h2>

          <p>
            We aspire to create a community where a student
            can access knowledge, a family can find support,
            and people can share their time, skills and resources
            to strengthen the communities around them.
          </p>
        </div>
      </section>

      <section className="impact-list section-pad">
        <div className="impact-row">
          <GraduationCap />
          <div>
            <h3>A student finds a mentor.</h3>
            <p>
              Someone willing to teach helps unlock confidence,
              curiosity and new possibilities.
            </p>
          </div>
        </div>

        <div className="impact-row">
          <HandHeart />
          <div>
            <h3>A family finds support.</h3>
            <p>
              A caring connection can help people feel seen
              and supported during a difficult time.
            </p>
          </div>
        </div>

        <div className="impact-row">
          <BookOpen />
          <div>
            <h3>Knowledge finds a new home.</h3>
            <p>
              A professional shares years of experience
              to shape another person's future.
            </p>
          </div>
        </div>

        <div className="impact-row">
          <Globe2 />
          <div>
            <h3>A community grows stronger.</h3>
            <p>
              Individuals come together around shared
              opportunities and meaningful action.
            </p>
          </div>
        </div>
      </section>

      <section className="impact-quote">
        <p>
          “The best technology doesn't just make life easier.
          <em> It makes life better.</em>”
        </p>
        <span>Technology with a human purpose</span>
      </section>
    </>
  );
}

// GET INVOLVED PAGE

// INTERACTIVE SPOTLIGHT CARD
function SpotlightCard({ children, className = "" }) {
  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    event.currentTarget.style.setProperty("--spot-x", `${x}px`);
    event.currentTarget.style.setProperty("--spot-y", `${y}px`);
  }

  return (
    <motion.div
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -7 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}


// GET INVOLVED PAGE
function GetInvolved() {
  const [formStatus, setFormStatus] = useState("idle");
  const [activeFaq, setActiveFaq] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    setFormStatus("sending");

    try {
      const response = await fetch(
        "https://formspree.io/f/xeagyrpj",
        {
          method: "POST",
          body: new FormData(form),
          headers: {
            Accept: "application/json"
          }
        }
      );

      if (response.ok) {
        setFormStatus("success");
        form.reset();
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
  }

  const faqs = [
    {
      question: "What is SAGOH?",
      answer:
        "SAGOH is a purpose-led social impact initiative that brings people together to give, teach, support and connect. Our goal is to make meaningful contributions and opportunities easier to discover and access."
    },
    {
      question: "Does SAGOH take a commission or personal share from contributions?",
      answer:
        "SAGOH does not take a personal share, commission or profit from contributions made through direct sender-to-receiver arrangements. Any applicable third-party payment processing charges, if present, should be disclosed separately."
    },
    {
      question: "Where does my contribution go?",
      answer:
        "Where a direct transfer arrangement is facilitated, the contribution goes from the sender to the intended receiver. The sender should be able to understand who they are supporting and the purpose of their contribution before proceeding."
    },
    {
      question: "Can I choose whom I want to support?",
      answer:
        "Our aim is to connect people with causes, individuals and opportunities that matter to them. The available choices depend on the initiatives and connections facilitated by SAGOH."
    },
    {
      question: "Can I contribute without making a financial donation?",
      answer:
        "Absolutely. You can share knowledge, teach a skill, volunteer your time, offer professional support, connect people or collaborate with an initiative. Every meaningful contribution matters."
    },
    {
      question: "How can I collaborate with SAGOH?",
      answer:
        "You can use the contact form on this page to tell us about your interests, ideas or organisation. Our team can then connect with you to explore meaningful opportunities."
    }
  ];

  return (
    <>
      <PageIntro
        eyebrow="GET INVOLVED"
        title="There is a place for you"
        accent="in this journey."
        text="You don't have to change the world overnight. Just start by changing one life. You have something valuable to give."
      />

      {/* FOUR PILLARS */}
      <section className="involve-grid section-pad">
        {pillars.map((p, index) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            whileHover={{ y: -7 }}
          >
            <div className="card-meta">
              <span>0{index + 1} / SAGOH</span>
              <span className="tamil">{p.tamil}</span>
            </div>

            <div className="pillar-icon">
              <p.icon size={27} strokeWidth={1.5} />
            </div>

            <h2>{p.title}<i>.</i></h2>
            <h4>{p.line}</h4>
            <p>{p.body}</p>

            <a href="#contact" className="text-link">
              I'd like to {p.title.toLowerCase()}
              <ArrowRight size={16} />
            </a>
          </motion.article>
        ))}
      </section>




      {/* FAQ SECTION */}
      <section className="faq-section section-pad">

        <div className="faq-layout">

          <motion.div
            className="faq-intro"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="eyebrow">A LITTLE MORE CLARITY</span>

            <h2>
              Good questions.
              <br />
              <em>Honest answers.</em>
            </h2>

            <p>
              We believe trust begins with understanding.
              Here are a few things you may want to know
              about SAGOH and the way we work.
            </p>

            <a href="#contact" className="text-link">
              Still have a question?
              <ArrowRight size={16} />
            </a>
          </motion.div>


          <div className="faq-list">

            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <motion.div
                  className={`faq-item ${isOpen ? "faq-active" : ""}`}
                  key={faq.question}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                >

                  <button
                    className="faq-question"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() =>
                      setActiveFaq(isOpen ? null : index)
                    }
                  >
                    <span className="faq-number">
                      0{index + 1}
                    </span>

                    <span className="faq-question-text">
                      {faq.question}
                    </span>

                    <motion.span
                      className="faq-arrow"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown size={19} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${index}`}
                        className="faq-answer-wrap"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.35,
                          ease: "easeInOut"
                        }}
                      >
                        <p className="faq-answer">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              );
            })}

          </div>

        </div>
      </section>


      {/* CONTACT SECTION */}
      <section className="contact-section section-pad" id="contact">

        <motion.div
          className="contact-copy"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="eyebrow">START A CONVERSATION</span>

          <h2>
            Every meaningful journey begins with a conversation.
          </h2>

          <p>
            Want to contribute, volunteer, share your knowledge,
            support an initiative or collaborate with us?
            We'd love to hear from you.
          </p>

          <div className="contact-card-info">
            <span className="eyebrow">OUR BELIEF</span>

            <h3>
              A little good can make a lasting difference.
            </h3>

            <p>
              Whatever you have to offer, there is a place for you
              in the SAGOH journey.
            </p>
          </div>
        </motion.div>


        <motion.form
          className="contact-card sagoh-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">CONNECT WITH SAGOH</span>

          <h3>Let's make good happen.</h3>

          <p className="form-intro">
            Tell us a little about yourself. We'd love to hear from you.
          </p>

          <div className="form-fields">

            <label htmlFor="sagoh-name">Your full name</label>
            <input
              id="sagoh-name"
              name="name"
              type="text"
              placeholder="Enter your name"
              autoComplete="name"
              required
            />

            <label htmlFor="sagoh-email">Email address</label>
            <input
              id="sagoh-email"
              name="email"
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
            />

            <label htmlFor="sagoh-interest">
              How would you like to contribute?
            </label>

            <select
              id="sagoh-interest"
              name="interest"
              required
              defaultValue=""
            >
              <option value="" disabled>Select an option</option>
              <option value="Give">Give</option>
              <option value="Teach">Teach</option>
              <option value="Support">Support</option>
              <option value="Connect">Connect</option>
              <option value="Collaborate">Collaborate</option>
            </select>

            <label htmlFor="sagoh-message">Your message</label>

            <textarea
              id="sagoh-message"
              name="message"
              rows="5"
              placeholder="Tell us how you'd like to be part of SAGOH..."
              required
            />

            <button
              className="button primary"
              type="submit"
              disabled={formStatus === "sending"}
            >
              {formStatus === "sending"
                ? "Sending..."
                : "Send Enquiry"}

              <ArrowRight size={17} />
            </button>

            {formStatus === "success" && (
              <p className="form-success" role="status">
                Thank you! Your message has been sent to SAGOH.
                We'll be glad to connect with you.
              </p>
            )}

            {formStatus === "error" && (
              <p className="form-error" role="alert">
                Something went wrong. Please try again.
              </p>
            )}

          </div>

          <p className="small-note">
            Your information will only be used to respond to your enquiry.
          </p>
        </motion.form>

      </section>
    </>
  );
}



// PAGE ROUTES — MUST STAY OUTSIDE GetInvolved()
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/impact" element={<Impact />} />
          <Route
            path="/get-involved"
            element={<GetInvolved />}
          />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

<section className="transparency-section section-pad">
  <div className="transparency-inner">
    <span className="eyebrow">OUR PROMISE</span>

    <h2>
      Your Contribution.
      <br />
      <span>Their Future.</span>
    </h2>

    <p className="transparency-intro">
      At SAGOH, we believe generosity should reach
      the people it is meant to help.
    </p>

    <div className="transparency-message">
      <h3>100% Transparency. Every Contribution Matters.</h3>
      <p>
        We do not take a personal share, commission,
        or profit from contributions. Where direct
        transfers are facilitated, support goes from
        the sender to the intended receiver.
      </p>
      <p>
        Our purpose is simple: connect people who want
        to help with people who need support, with
        honesty, dignity and transparency.
      </p>
    </div>

    <div className="transparency-steps">
      <article>
        <span>01</span>
        <h3>You Choose to Help</h3>
        <p>Choose a person or cause you wish to support.</p>
      </article>

      <article>
        <span>02</span>
        <h3>Direct Contribution</h3>
        <p>Your contribution is sent directly to the intended receiver.</p>
      </article>

      <article>
        <span>03</span>
        <h3>Real Impact</h3>
        <p>Your kindness helps create meaningful change.</p>
      </article>
    </div>
  </div>
</section>
