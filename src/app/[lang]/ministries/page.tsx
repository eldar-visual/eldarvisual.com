import Image from 'next/image';
import styles from './ministries.module.css';
import { getDictionary } from '@/getDictionary';
import AuditForm from './AuditForm';
import MinistryProof from './MinistryProof';

type PageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang === 'he' ? 'he' : 'en');
  return {
    ...dict.ministries.metadata,
    openGraph: {
      ...dict.ministries.metadata,
      url: `https://eldarvisual.com/${lang}/ministries`,
    },
  };
}

export default async function MinistriesPage({ params }: PageProps) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang;
  const { ministries: dict } = await getDictionary(lang === 'he' ? 'he' : 'en');

  return (
    <div className={`${styles.pageWrapper} ${lang === 'en' ? styles.englishPage : ''}`}>
      {/* Hero Section */}
      <section className={styles.heroViewport}>
        <div className={styles.imageWrapper}>
          <Image 
            src="/MiniHero.png" 
            alt={dict.hero.imageAlt}
            fill
            priority
            sizes="100vw"
            className={styles.bgImage}
          />
          <div className={styles.overlay}></div>
        </div>
        
        <div className={styles.heroContent}>
          <span className={styles.tag}>{dict.hero.tag}</span>
          <h1 className={styles.title}>
            {dict.hero.title} <br /> {dict.hero.gradient}
          </h1> 
          <p className={styles.subtitle}>
            {dict.hero.subtitle}</p>
          <div className={styles.ctaGroup}>
            <a href="#audit-form" className={styles.primaryCta}>{dict.hero.cta}</a>
            {lang === 'en' && <a href="#selected-work" className={styles.secondaryCta}>View the Work <span aria-hidden="true">↓</span></a>}
          </div>
        </div> 
      </section>

      {/* Main Content */}
      <div className={styles.container}>
        {lang === 'en' ? <MinistryProof /> : (
          <>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{dict.problem.title}</h2>
          <div className={styles.grid}>
            <div className={styles.card}>
              <h3>{dict.problem.cards[0].title}</h3>
              <p>{dict.problem.cards[0].description}</p>
            </div>
            <div className={styles.card}>
              <h3>{dict.problem.cards[1].title}</h3>
              <p>{dict.problem.cards[1].description}</p>
            </div>
            <div className={styles.card}>
              <h3>{dict.problem.cards[2].title}</h3>
              <p>{dict.problem.cards[2].description}</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{dict.solution.title}</h2>
          <div className={styles.grid}>
            <div className={styles.cardHighlight}>
              <h3>{dict.solution.cards[0].title}</h3>
              <p>{dict.solution.cards[0].description}</p>
            </div>
            <div className={styles.cardHighlight}>
              <h3>{dict.solution.cards[1].title}</h3>
              <p>{dict.solution.cards[1].description}</p>
            </div>
            <div className={styles.cardHighlight}>
              <h3>{dict.solution.cards[2].title}</h3>
              <p>{dict.solution.cards[2].description}</p>
            </div>
          </div>
        </section>
          </>
        )}
        <section id="audit-form" className={styles.auditSection} aria-labelledby="audit-form-title">
          <h2 id="audit-form-title">{dict.audit.title}</h2>
          <p>{dict.audit.description}</p>
          {lang === 'en' && (
            <div className={styles.reviewScope}>
              <p>An initial review of your content, navigation and visitor experience, with a short written summary and suggested priorities.</p>
              <p>This is not a security audit, code review or comprehensive performance or accessibility test. I’ll confirm the scope and delivery timing by email.</p>
              <p>The initial review is free, with no obligation to start a project. Your details are used to respond to your enquiry.</p>
            </div>
          )}
          <AuditForm dict={dict.audit} lang={lang === 'he' ? 'he' : 'en'} />
        </section>
        {lang === 'en' && (
          <footer className={styles.landingFooter}>
            <a href="mailto:aviram@eldarvisual.com">aviram@eldarvisual.com</a>
            <span>EldarVisual · Aviram Eldar</span>
          </footer>
        )}
      </div>
    </div>
  );
}
