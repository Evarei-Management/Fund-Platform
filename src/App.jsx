import React from "react";
import { animate, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CircleDollarSign,
  Globe2,
  Grid2X2,
  Layers3,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Target,
  Users2,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: .7, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: .09, delayChildren: .04 } },
};

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Evarei Management">
      <span className="logoBars"><i /><i /><i /></span>
      <span className="logoText"><b>EVAREI</b><b>MANAGEMENT</b></span>
    </a>
  );
}

function Navbar() {
  return (
    <motion.nav className="navbar" initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
      <Logo />
      <div className="navLinks">
        <a href="#solutions">Solutions</a>
        <a href="#approach">Platform</a>
        <a href="#approach">Approach</a>
        <a href="#about">About</a>
        <a href="#insights">Insights</a>
        <a href="#contact">Contact</a>
        <a className="navCta" href="#contact">Schedule a Consultation</a>
      </div>
    </motion.nav>
  );
}


function AnimatedCounter({ value, suffix = "", prefix = "" }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, latest => Math.round(latest).toLocaleString());

  React.useEffect(() => {
    const controls = animate(count, value, { duration: 1.8, ease: "easeOut" });
    return () => controls.stop();
  }, [count, value]);

  return <>{prefix}<motion.span>{rounded}</motion.span>{suffix}</>;
}

function PremiumStorytelling() {
  const panels = [
    ["01", "Compress time", "Reduce the friction between fund concept, operating infrastructure and launch readiness."],
    ["02", "Coordinate complexity", "Bring strategy, platform, documentation, governance and service providers into one controlled workflow."],
    ["03", "Launch with credibility", "Position the fund with institutional quality from the first investor conversation."],
  ];
  return (
    <section className="cinematicStory">
      <div className="storySticky">
        <motion.div className="storyIntro" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="kicker">Scroll-driven launch story</span>
          <h2>Every fund launch has moving parts. We make them move together.</h2>
        </motion.div>
        <div className="storyPanels">
          {panels.map(([num, title, text], index) => (
            <motion.article key={title} className="storyPanel" initial={{ opacity: 0, y: 55, scale: .94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: false, margin: "-18% 0px -18% 0px" }} transition={{ duration: .7, delay: index * .05 }}>
              <b>{num}</b><h3>{title}</h3><p>{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FundStructureVisual() {
  const layers = [
    ["Investors", "Capital commitments"],
    ["Fund Vehicle", "Governance + terms"],
    ["Platform", "Admin · KYC · reporting"],
    ["Portfolio", "Deployment + monitoring"],
  ];
  return (
    <div className="fundStructureVisual">
      <div className="structureAura" />
      {layers.map(([title, detail], index) => (
        <motion.div key={title} className={`structureLayer layer${index + 1}`} initial={{ opacity: 0, y: 26, scale: .96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: .58, delay: index * .12 }}>
          <b>{String(index + 1).padStart(2, "0")}</b><span>{title}</span><small>{detail}</small>
        </motion.div>
      ))}
      <motion.div className="structureFlow" animate={{ y: ["0%", "72%", "0%"] }} transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }} />
    </div>
  );
}

function StructureSection() {
  return (
    <section className="structureSection">
      <motion.div className="structureCopy" initial={{ opacity: 0, x: -34 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
        <span className="kicker">Premium fund structure visualisation</span>
        <h2>Institutional architecture, without building every component yourself.</h2>
        <p>Evarei coordinates the operating design around the sponsor, fund vehicle, regulated partners, administration workflow and portfolio oversight.</p>
      </motion.div>
      <FundStructureVisual />
    </section>
  );
}





function CapitalFlowNetwork() {
  const routes = [
    "M90 390 C 280 280, 510 305, 780 160",
    "M160 460 C 390 420, 520 520, 900 330",
    "M230 180 C 420 250, 520 160, 760 250",
    "M60 280 C 280 210, 540 390, 950 110"
  ];
  const nodes = [["Dubai",80,68],["London",42,36],["Singapore",68,48],["New York",26,58],["Cayman",54,72]];
  return (
    <div className="capitalFlowNetwork" aria-hidden="true">
      <svg viewBox="0 0 1000 560" preserveAspectRatio="none">
        <defs><linearGradient id="routeGold" x1="0" x2="1"><stop offset="0%" stopColor="rgba(255,217,106,.08)" /><stop offset="55%" stopColor="rgba(216,170,53,.55)" /><stop offset="100%" stopColor="rgba(74,166,255,.34)" /></linearGradient></defs>
        {routes.map((d, i) => <motion.path key={d} d={d} className="capitalRoute" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 2.4, delay: 0.4 + i * 0.18, ease: "easeInOut" }} />)}
      </svg>
      {routes.map((_, i) => <motion.span key={i} className={`capitalParticle particle${i + 1}`} animate={{ offsetDistance: ["0%", "100%"] }} transition={{ duration: 5.5 + i * 0.8, repeat: Infinity, delay: i * 0.7, ease: "easeInOut" }} />)}
      {nodes.map(([label, x, y], i) => <motion.div key={label} className="flowNode" style={{ left: `${x}%`, top: `${y}%` }} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 + i * 0.12, duration: 0.45 }}><i /><span>{label}</span></motion.div>)}
    </div>
  );
}

function PremiumArchitectureVisual() {
  const items = [["01","Sponsor","Mandate + thesis"],["02","Fund","Structure + terms"],["03","Platform","Admin · KYC · reporting"],["04","Portfolio","Deployment + control"],["05","Investors","Reporting + confidence"]];
  return (
    <div className="premiumArchitectureVisual">
      <div className="archCore"><span>Fund</span><strong>Architecture</strong></div>
      <motion.div className="archPulse" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }} />
      <motion.div className="archPulse archPulseTwo" animate={{ rotate: -360 }} transition={{ duration: 26, repeat: Infinity, ease: "linear" }} />
      <div className="archItems">{items.map(([num,title,detail], index) => <motion.div key={title} className={`archItem archItem${index + 1}`} initial={{ opacity: 0, scale: 0.82 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.48, delay: index * 0.09 }}><b>{num}</b><span>{title}</span><small>{detail}</small></motion.div>)}</div>
    </div>
  );
}

function PremiumUpgradeSection() {
  return (
    <section className="premiumUpgradeSection" id="architecture">
      <motion.div className="premiumUpgradeCopy" initial={{ opacity: 0, x: -34 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
        <span className="kicker">Live fund architecture</span>
        <h2>Commercial thinking connected to institutional infrastructure.</h2>
        <p>Evarei’s value is not only coordinating technical providers. It is applying commercial fund-building expertise to the operating architecture that helps emerging managers launch, operate and grow.</p>
      </motion.div>
      <PremiumArchitectureVisual />
    </section>
  );
}


function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const lightX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const lightY = useSpring(mouseY, { stiffness: 90, damping: 24 });

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  }

  return (
    <section className="hero" id="top" onMouseMove={handleMouseMove}>
      <motion.div className="mouseLight" style={{ left: lightX, top: lightY }} />
      <div className="heroBackground" />
      <div className="heroOverlay" />
      <div className="heroGlobeBackground" aria-hidden="true">
        <CapitalFlowNetwork />
        <div className="bgGlobeCore">
          <div className="bgGlobeGrid" />
          <div className="bgGlobeHorizon" />
          <div className="bgGlobeOrbit bgOrbitOne" />
          <div className="bgGlobeOrbit bgOrbitTwo" />
          <div className="bgGlobeOrbit bgOrbitThree" />
          <div className="bgGlobeOrbit bgOrbitFour" />
          <div className="bgGlobeLight bgLightOne" />
          <div className="bgGlobeLight bgLightTwo" />
          <div className="bgGlobeLight bgLightThree" />
          <div className="bgGlobeLight bgLightFour" />
          <div className="bgGlobeLight bgLightFive" />
          <div className="bgGlobeSweep" />
        </div>
      </div>
      <Navbar />

      <div className="heroContent">
        <motion.div className="heroCopy" variants={stagger} initial="hidden" animate="show">
          <motion.div className="eyebrow" variants={fadeUp}>
            <span className="eyebrowLine" /> Private fund platform solutions
          </motion.div>

          <motion.h1 variants={fadeUp}>
            Launch Your<br />
            Private Fund.
          </motion.h1>

          <motion.p variants={fadeUp} className="heroSubline">
            Fast, smart, cost-efficient institutional platform solutions.
          </motion.p>

          <motion.p variants={fadeUp}>
            Evarei helps emerging fund managers, sponsors and investment teams move from fund concept to institutional launch with greater speed, structure and control.
          </motion.p>

          <motion.div className="heroActions" variants={fadeUp}>
            <a className="button primary" href="#solutions">Explore Our Solutions <ArrowRight size={17} /></a>
            <a className="button ghost" href="#approach">Our Approach <ArrowRight size={17} /></a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div className="metricStrip" variants={stagger} initial="hidden" animate="show">
        <motion.div variants={fadeUp} whileHover={{ y: -8 }}>
          <Users2 />
          <strong><AnimatedCounter value={4} suffix="+" /></strong>
          <span>Active Mandates</span>
          <small>Across diverse strategies and jurisdictions</small>
        </motion.div>
        <motion.div variants={fadeUp} whileHover={{ y: -8 }}>
          <CircleDollarSign />
          <strong>US$<AnimatedCounter value={300} suffix="M+" /></strong>
          <span>Targeted AUM</span>
          <small>Across live client engagements</small>
        </motion.div>
        <motion.div variants={fadeUp} whileHover={{ y: -8 }}>
          <Globe2 />
          <strong>Multiple</strong>
          <span>Jurisdictions</span>
          <small>Global structuring and operating reach</small>
        </motion.div>
        <motion.div variants={fadeUp} whileHover={{ y: -8 }}>
          <ShieldCheck />
          <strong>Institutional</strong>
          <span>Infrastructure</span>
          <small>Built for scale, control and compliance</small>
        </motion.div>
      </motion.div>
    </section>
  );
}

const launchSteps = [
  ["01", "Strategy", "Define investment thesis, positioning and fund objectives.", Target],
  ["02", "Structure", "Design optimal fund structure, terms and governance.", Layers3],
  ["03", "Platform", "Coordinate platform, administration and operating processes.", Grid2X2],
  ["04", "Launch", "Coordinate legal, regulatory and investor readiness.", ShieldCheck],
  ["05", "Operate", "Deliver ongoing operations, reporting and investor service.", BarChart3],
];

function LaunchArchitecture() {
  return (
    <section className="architecture" id="approach">
      <motion.div className="sectionIntro" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <span className="kicker">The Evarei Fund Launch Architecture</span>
        <h2>From strategy to scale.<br />A connected path to launch.</h2>
        <p>
          An integrated architecture that aligns strategy, structure, platform and operations so you can launch faster and operate with institutional confidence.
        </p>
      </motion.div>

      <div className="launchPath">
        <svg viewBox="0 0 1200 240" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="pathGold" x1="0" x2="1">
              <stop offset="0%" stopColor="rgba(216,170,53,.25)" />
              <stop offset="65%" stopColor="rgba(216,170,53,.95)" />
              <stop offset="100%" stopColor="rgba(255,217,106,1)" />
            </linearGradient>
          </defs>
          <path d="M70 135 C280 135 380 135 500 136 C680 138 820 145 1130 46" fill="none" stroke="url(#pathGold)" strokeWidth="4" strokeLinecap="round" />
        </svg>

        <div className="stepsGrid">
          {launchSteps.map(([num, title, text, Icon]) => (
            <motion.div
              className="launchStep"
              key={title}
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -8, scale: 1.025 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
            >
              <div className="stepIcon"><span>{num}</span></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div className="statement" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <Sparkles />
        <p>We don’t just advise. We <em>build, coordinate and execute</em> the entire fund launch process — so you can focus on performance, not plumbing.</p>
      </motion.div>
    </section>
  );
}

function Solutions() {
  const items = [
    ["Fund Strategy", "Investment thesis, positioning, market narrative and investor proposition."],
    ["Launch Infrastructure", "Platform coordination, documentation workflow and operating model design."],
    ["Governance & Control", "Decision pathways, reporting cadence, controls and stakeholder alignment."],
  ];

  return (
    <section className="solutions" id="solutions">
      <div className="solutionHeader">
        <span className="kicker">Solutions</span>
        <h2>Everything needed to move from fund idea to institutional launch.</h2>
      </div>
      <div className="solutionGrid">
        {items.map(([title, text], index) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.58, delay: index * 0.08 }}
          >
            <CheckCircle2 />
            <h3>{title}</h3>
            <p>{text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function TrustedBy() {
  return (
    <section className="trusted" id="about">
      <span className="kicker">Trusted by leading investors and sponsors</span>
      <div>
        <span>Family Offices</span>
        <span>Asset Managers</span>
        <span>Private Equity Sponsors</span>
        <span>Institutional Investors</span>
        <span>Wealth Managers</span>
      </div>
    </section>
  );
}


function Insights() {
  const insights = [
    [
      "Most providers solve regulatory requirements.",
      "They help establish the vehicle, prepare documentation and coordinate service providers. Those elements are essential, but they are only part of the journey."
    ],
    [
      "We focus on the commercial reality.",
      "A successful fund requires more than legal and operational infrastructure. Strategy, market positioning, investor readiness, governance, operating discipline and commercial execution all need to work together."
    ],
    [
      "Investors back managers, not structures.",
      "A well-documented fund is important. A compelling investment proposition, credible operating model and institutional approach are what ultimately attract capital and create long-term success."
    ],
  ];

  return (
    <section className="insights" id="insights">
      <div className="solutionHeader insightsHeader">
        <span className="kicker">Insights & Perspective</span>
        <h2>Launching a fund is easy. Building a successful one is not.</h2>
        <p>
          Institutional fund infrastructure is only one piece of the equation. Emerging managers also need commercial thinking, operating expertise and a credible path to investor confidence.
        </p>
      </div>
      <div className="insightsGrid">
        {insights.map(([title, text], index) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            <b>{String(index + 1).padStart(2, "0")}</b>
            <h3>{title}</h3>
            <p>{text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}


function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contactCard">
        <span className="kicker">Start the conversation</span>
        <h2>Have a fund strategy that needs a credible platform?</h2>
        <p>Share the mandate, target strategy, target investors, geography and expected fund size. Evarei can help define the practical route from fund concept to coordinated platform launch.</p>
        <div className="heroActions">
          <a className="button primary" href="mailto:inquiries@evarei.com">inquiries@evarei.com <ArrowRight size={17} /></a>
          <a className="button ghost" href="https://www.evarei.com" target="_blank" rel="noreferrer">www.evarei.com</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <Logo />
      <div className="disclaimer">
        <LockKeyhole size={16} />
        <p>
          Evarei Management LLC is a management consultancy. Evarei is not regulated as an investment manager, fund manager, broker, placement agent, financial adviser or securities arranger. Nothing on this website constitutes an offer, solicitation, recommendation, fund promotion or regulated financial advice. Any regulated fund management, investor onboarding, AML/KYC, compliance, subscription, administration or custody activity is undertaken by authorised third-party platform and service-provider partners, as applicable.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main>
      <Hero />
      <Solutions />
      <LaunchArchitecture />
      <PremiumStorytelling />
      <StructureSection />
      <PremiumUpgradeSection />
      <TrustedBy />
      <Insights />
      <Contact />
      <Footer />
    </main>
  );
}
