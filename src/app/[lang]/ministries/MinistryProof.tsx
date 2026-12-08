import Image from 'next/image';
import Testimonial from '@/components/Testimonial';
import en from '@/dictionaries/en.json';
import styles from './ministries.module.css';

export default function MinistryProof() {
  return (
    <>
      <section id="selected-work" className={styles.workSection} aria-labelledby="work-title">
        <p className={styles.eyebrow}>Selected work</p>
        <h2 id="work-title" className={styles.proofTitle}>See what I’ve built.</h2>
        <article className={styles.projectRow}>
          <a className={styles.previewLink} href="https://johnnythescroll.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit Johnny the Scroll (opens in a new tab)">
            <Image src="/jts-hero.webp" alt="Johnny the Scroll website preview" width={1000} height={700} sizes="(max-width: 760px) 90vw, 520px" className={styles.previewImage} />
          </a>
          <div className={styles.projectText}>
            <span className={styles.projectBadge}>Client website · Tour guide in Israel</span>
            <h3>Johnny the Scroll</h3>
            <p>Johan needed a website that introduced him as a tour guide, presented his tours and gave visitors a clear way to get in touch.</p>
            <p>I planned the content and navigation, designed the interface, developed the site and took it live, working directly with Johan throughout.</p>
            <a className={styles.proofLink} href="https://johnnythescroll.com/" target="_blank" rel="noopener noreferrer">Visit Johnny’s website <span aria-hidden="true">↗</span><span className={styles.screenReaderOnly}> (opens in a new tab)</span></a>
          </div>
        </article>
        <Testimonial dict={en.testimonial} />
      </section>

      <section className={styles.demoSection} aria-labelledby="demo-title">
        <div className={styles.projectRow}>
          <div className={styles.projectText}>
            <span className={styles.projectBadge}>Demonstration · Not a client project</span>
            <h2 id="demo-title" className={styles.proofTitle}>Are You In?</h2>
            <p>A working example of a different visual direction. Explore the pages and interactions to see the design in use.</p>
            <a className={styles.proofLink} href="https://areyouin.netlify.app/" target="_blank" rel="noopener noreferrer">Explore the demonstration <span aria-hidden="true">↗</span><span className={styles.screenReaderOnly}> (opens in a new tab)</span></a>
          </div>
          <a className={styles.previewLink} href="https://areyouin.netlify.app/" target="_blank" rel="noopener noreferrer" aria-label="Explore Are You In? (opens in a new tab)">
            <Image src="/are-you-in-preview.png" alt="Are You In? demonstration website preview" width={1000} height={700} sizes="(max-width: 760px) 90vw, 520px" className={styles.previewImage} />
          </a>
        </div>
      </section>

      <section id="about" className={styles.aboutSection} aria-labelledby="about-title">
        <div>
          <p className={styles.eyebrow}>Who you’ll work with</p>
          <h2 id="about-title" className={styles.proofTitle}>I’m Aviram Eldar.</h2>
        </div>
        <div className={styles.aboutCopy}>
          <p>I’m a designer and developer based in Israel, and a Jewish believer in Yeshua. I work directly with you on planning, design, development and launch.</p>
          <p>Your website should help people understand your ministry and find their next step, whether that’s reading, getting in touch or supporting your work. That starts with understanding your audience and what you need the site to do.</p>
          <a className={styles.proofLink} href="#audit-form">Let’s start with your website <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className={styles.approachSection} aria-labelledby="approach-title">
        <h2 id="approach-title" className={styles.proofTitle}>A clear path from planning to launch.</h2>
        <ol className={styles.approachGrid}>
          <li><h3>01 · Understand & plan</h3><p>Clarify your audience, the content they need and the actions you want them to take.</p></li>
          <li><h3>02 · Design & build</h3><p>Shape the content and navigation, then build a website that is clear and easy to use on desktop and mobile.</p></li>
          <li><h3>03 · Review & launch</h3><p>Check the pages, navigation and forms together. Launch after your approval and agree on any ongoing support.</p></li>
        </ol>
      </section>
    </>
  );
}
