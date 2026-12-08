import React from "react";
import {Brand, Mark, ArrowIcon, Avatars, GrowthCard, ServiceList, ServiceCards, TeamGrid, StorySlider, FaqList, Newsletter} from "./components";

export function Header({menuOpen,onToggle}) {
  return (
    <header className="navbar wrap"><nav className="nav" aria-label="Main navigation"><a className="logo" href="#home"><Brand /></a><div id="navlinks" className={"navlinks"+(menuOpen?" open":"")}><a href="#about">About</a><a href="#services">Services</a><a href="#pricing">Approach</a><a href="#team">Team</a><a href="#insights">Insights</a></div><div className="nav-actions"><a className="phone" href="#contact">Get in touch <ArrowIcon/></a><a className="btn" href="#contact">Book a call</a><button className="menu" aria-controls="navlinks" aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={onToggle}><i></i><i></i></button></div></nav></header>
  );
}

export function Hero({}) {
  return (
    <section className="hero wrap" id="main" tabIndex={-1}><div className="hero-copy"><a className="announcement" href="#insights"><span className="new"><i></i>New</span> 2026 Digital Growth Guide is live</a><h1><span className="hero-line"><span>Build, Grow &amp;</span></span><span className="hero-line"><span>Scale Your Brand</span></span><span className="hero-line accent"><span>With Clarity</span></span></h1><p className="hero-text">Independent digital experts who turn your ideas, websites and marketing into one clear, long-term growth strategy.</p><div className="actions"><a className="group" href="#contact"><span className="btn">Book a consultation</span><span className="arrow"><ArrowIcon/></span></a><a className="btn outline" href="#services">How it works</a></div><div className="trust"><Avatars /><div><strong>Built for growth</strong><small>strategy, design &amp; execution</small></div><div className="vline"></div><div><strong>360° service</strong><small>strategy to execution</small></div></div></div><div className="hero-visual"><img className="hero-photo" src="/assets/hero.webp" alt="Smiling professional in a bright office" fetchPriority="high" /><div className="ring"></div><div className="hero-chip"><span className="mark"><Mark /></span><div><strong>Growth partners</strong><small>Strategy meets creativity</small></div></div><GrowthCard /><a className="meeting-chip" href="#contact"><img src="/assets/meeting.webp" alt="" /><div><strong>Free 30-min call</strong><small>Let's explore your goals</small></div></a></div></section>
  );
}

export function About({onOpen}) {
  return (
    <section className="section paper" id="about"><div className="wrap split"><div className="media about-media reveal"><img src="/assets/about.webp" alt="Team collaborating around a table" loading="lazy" /><div className="founded"><strong>360°</strong><small>Creative &amp; digital solutions</small></div></div><div className="stack"><span className="tag reveal">About us</span><h2 className="reveal">We Started Xporate Growth to Make Digital Growth <span className="accent">Feel Human.</span></h2><p className="reveal">Great digital work starts with understanding your business. We bring strategy, design, development and marketing together to build experiences that actually move your brand forward.</p><div className="checks reveal"><div>One dedicated team that knows your brand</div><div>Clear reporting and continuous improvement</div><div>Transparent pricing, no hidden surprises</div></div><div className="actions reveal"><a className="group" href="#team"><span className="btn">Our story</span><span className="arrow"><ArrowIcon/></span></a><a className="btn outline" href="#team">Meet the team</a></div></div></div></section>
  );
}

export function Services({onOpen}) {
  return (
    <section className="section" id="services"><div className="wrap services-layout"><div className="stack services-intro"><span className="tag reveal">What we do</span><h2 className="reveal">Solutions for <span className="accent">Every Stage</span> of Growth</h2><p className="reveal">From your first website to scaling performance campaigns, one creative team handles it end to end.</p><a className="btn reveal" href="#approach">All services</a></div><ServiceList onOpen={onOpen} /></div></section>
  );
}

export function Approach({onOpen}) {
  return (
    <section className="section forest" id="approach"><div className="wrap"><div className="head-row"><div className="stack"><span className="tag dark reveal">Our services</span><h2 className="reveal">Growth for <span className="lime-text">Every</span><br /> Corner of Your Business</h2></div><div className="stack head-right"><p className="reveal">Choose one service or bring them all together — every project is shaped by the same collaborative team.</p><a href="#contact" className="btn lime reveal">View all services</a></div></div><ServiceCards onOpen={onOpen} /></div></section>
  );
}

export function Pricing({onOpen}) {
  return (
    <section className="section" id="pricing"><div className="wrap split pricing-split"><div className="media why-media reveal"><img src="/assets/meeting.webp" alt="Strategy discussion with a client" loading="lazy" /><span className="price-chip">✓   Transparent project-based pricing</span></div><div className="stack"><span className="tag reveal">Why Xporate Growth</span><h2 className="reveal">Clear Plans.<br /><span className="accent">No Fine Print.</span></h2><div className="comparison reveal"><table><thead><tr><th scope="col">What you get</th><th scope="col"><span className="compare-brand"><Mark/>Xporate Growth</span></th><th scope="col">Basic package</th></tr></thead><tbody>{[['Project scope','Defined upfront','Limited'],['Custom design','Included','Template only'],['Growth strategy','Integrated','Separate'],['Dedicated team','Available','Shared'],['Performance review','Ongoing options','One-time']].map(([label,yes,no])=><tr key={label}><th scope="row">{label}</th><td><span className="compare-value"><span className="compare-icon positive" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none"><path d="m5 10 3.3 3.3L15 6.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg></span>{yes}</span></td><td><span className="compare-value"><span className="compare-icon negative" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none"><path d="m7 7 6 6m0-6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg></span>{no}</span></td></tr>)}</tbody></table></div><div className="actions reveal"><a className="group" href="#contact"><span className="btn">Get pricing</span><span className="arrow"><ArrowIcon/></span></a><a className="btn outline" href="#contact">Book a call</a></div></div></div></section>
  );
}

export function Team({onOpen}) {
  return (
    <section className="section paper" id="team"><div className="wrap"><div className="head-row"><div className="stack"><span className="tag reveal">Our people</span><h2 className="reveal">The People Behind<br /><span className="accent">Every Brand</span> We Build</h2></div><div className="stack head-right"><p className="reveal">Strategists, designers, developers and growth specialists working together — so nothing gets lost between the briefs.</p><div className="actions reveal"><a className="btn" href="#contact">Meet the team</a><a className="btn outline" href="#contact">Join us</a></div></div></div><TeamGrid /></div></section>
  );
}

export function Stats({onOpen}) {
  return (
    <section className="section stats-section"><div className="wrap"><div className="stats-band reveal"><div className="stats-top"><h3>Everything your brand needs<br /> to move forward.</h3><div className="certs"><span>↗ Strategy</span><span>↗ Creativity</span><span>↗ Technology</span></div></div><div className="stats-grid"><div><strong>360°</strong><small>digital services</small></div><div><strong>04</strong><small>core capabilities</small></div><div><strong>01</strong><small>dedicated team</small></div><div><strong>30 min</strong><small>free discovery call</small></div></div></div></div></section>
  );
}

export function Stories({onOpen}) {
  return (
    <section className="section stories" id="stories"><div className="wrap"><StorySlider onOpen={onOpen} /><div className="logos reveal" aria-label="Platforms we work with"><span>● Shopify</span><span>WEBFLOW</span><span>● WordPress</span><span>○ Google</span><span>META</span><span>○ React</span></div></div></section>
  );
}

export function Insights({onOpen}) {
  return (
    <section className="section paper" id="insights"><div className="wrap"><div className="head-row"><div className="stack"><span className="tag reveal">Journal</span><h2 className="reveal">Growth Notes From<br /><span className="accent">Our Experts</span></h2></div><a className="btn outline reveal" href="#journal-cards">Browse the journal</a></div><div className="insights-grid" id="journal-cards"><article className="blog-card reveal"><div className="blog-image"><img src="/assets/blog0.webp" alt="Business presentation" loading="lazy" /><span>Marketing</span></div><div className="blog-body"><small>Growth strategy   ◷ 6 min</small><h3>Five Digital Marketing Moves for Growing Brands</h3></div><button className="card-footer article-btn" data-article="0">Read article <span className="arrow outline"><ArrowIcon/></span></button></article><article className="guide reveal"><span className="tag dark">Free guide</span><h3>The 2026 Digital Growth Playbook</h3><div className="book-back"></div><div className="book"><b><Mark /></b><strong>Digital<br />Growth<br />Playbook</strong><small>2026 edition</small></div><div className="guide-bottom"><small>Quick guide · TXT</small><a className="group" href="/assets/growth-playbook.txt" download><span className="btn">Download</span><span className="arrow forest-arrow"><ArrowIcon/></span></a></div></article><article className="blog-card reveal"><div className="blog-image"><img src="/assets/blog1.webp" alt="Professional using a laptop" loading="lazy" /><span>Web design</span></div><div className="blog-body"><small>Website strategy   ◷ 4 min</small><h3>How to Build a Website That Actually Converts</h3></div><button className="card-footer article-btn" data-article="1">Read article <span className="arrow outline"><ArrowIcon/></span></button></article></div></div></section>
  );
}

export function FAQ({onOpen}) {
  return (
    <section className="section" id="faq"><div className="wrap"><div className="stack center"><span className="tag reveal">FAQ</span><h2 className="reveal">Good Questions,<br /><span className="accent">Straight Answers</span></h2></div><div className="faq-grid"><FaqList /><aside className="support reveal"><div><Avatars /><h3>Still have a question?</h3><p>Talk to a real digital expert — no sales script, no obligation.</p></div><a className="group" href="#contact"><span className="btn">Ask an expert</span><span className="arrow forest-arrow"><ArrowIcon/></span></a></aside></div></div></section>
  );
}

export function Footer(){
  return <footer className="forest footer" id="contact"><div className="wrap">
    <div className="footer-cta"><div className="footer-cta-copy"><span className="footer-eyebrow reveal"><i/> Your next chapter starts here</span><h2 className="reveal">Let's Build a Brand<br/><span className="lime-text">You Can Grow With.</span></h2><p className="reveal">Strategy, design and technology. One team for your next big move.</p></div><div className="actions reveal"><button className="group" id="book-call"><span className="btn lime">Book a free call</span><span className="arrow"><ArrowIcon/></span></button><a className="btn ghost" href="#pricing">See pricing</a></div></div>
    <div className="footer-cols"><div className="footer-brand-col reveal"><a className="logo footer-logo" href="#home"><Brand/></a><p>Get practical digital growth insights, delivered to your inbox.</p><Newsletter/></div><div className="footer-link-col reveal"><h4>Services</h4><a href="#services">Web development</a><a href="#services">Digital marketing</a><a href="#discovery">SEO &amp; content</a><a href="#services">Brand design</a></div><div className="footer-link-col reveal"><h4>Company</h4><a href="#about">About us</a><a href="#team">Our team</a><a href="#contact">Careers</a><a href="#insights">Journal</a></div><div className="footer-link-col reveal"><h4>Contact</h4><a href="#contact">Send an enquiry <ArrowIcon/></a><span>Remote-first agency</span><button className="text-button footer-project" data-contact="">Start a project <ArrowIcon/></button></div></div>
    <div className="footer-bottom"><small>© 2026 Xporate Growth. All rights reserved.</small><div><button className="text-button" data-info="privacy">Privacy</button><button className="text-button" data-info="terms">Terms</button><a className="back-top" href="#home">Back to top <span className="back-top-icon"><ArrowIcon direction="up"/></span></a></div></div>
  </div></footer>;
}
