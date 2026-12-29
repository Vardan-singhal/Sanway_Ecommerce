import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, BadgeCheck, Box, ChevronDown, CircleGauge, Factory, Handshake, Layers,
  Lightbulb, Settings, ShieldCheck, Trophy, UsersRound,
} from "lucide-react";
import { SANWAY_BRAND } from "@/data/brand";
import { aboutPhotos, companyTimeline, type AboutPhoto } from "@/data/companyTimeline";
import { ScrollReveal } from "@/components/home/ScrollReveal";
import { AboutCount, ManufacturingWorkflow } from "./AboutExperience";
import { CompanyTimeline } from "./CompanyTimeline";
import styles from "./AboutPage.module.css";

export const metadata: Metadata = {
  title: "About SANWAY",
  description:
    "Learn about SANWAY (MRP Home Appliances Pvt. Ltd.), our 40+ years of appliance engineering heritage, Mission Statement, Core Values, and OEM capabilities in Sonipat, Haryana.",
  alternates: { canonical: "/about" },
};

const stats = [
  { value: 40, title: "Years of Experience", icon: Trophy },
  { value: 16, title: "Product Categories", icon: Layers },
  { value: 50, title: "Happy Customers", icon: UsersRound },
];

const advantages = [
  { title: "Customization Capabilities", description: "Tailored colours, finishes, packaging and OEM branding.", icon: Settings },
  { title: "Cutting-Edge Technology", description: "Continuous R&D and motor design refinement.", icon: CircleGauge },
  { title: "Uncompromising Quality", description: "Multi-stage inspection and final load testing.", icon: ShieldCheck },
  { title: "Seamless Collaboration", description: "Direct support from concept through production.", icon: Handshake },
  { title: "Scalability & Flexibility", description: "Support for pilot runs and larger production volumes.", icon: Layers },
  { title: "Vertical Integration", description: "In-house motor manufacturing, moulding and tooling.", icon: Box },
];

const valueIcons = [UsersRound, Lightbulb, ShieldCheck, BadgeCheck];

function AboutLink({ href, children, warm = false }: { href: string; children: string; warm?: boolean }) {
  return <Link href={href} className={styles.button} data-warm={warm || undefined}>{children}<ArrowRight aria-hidden="true" /></Link>;
}

function Wave({ variant }: { variant: "journeyEntry" | "journeyExit" | "contact" }) {
  return (
    <svg className={styles.wave} data-wave={variant} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
      <path className={styles.waveBack} d="M0 68C273-16 464 4 703 39S1116 85 1440 9V90H0Z" />
      <path className={styles.waveEdge} d="M0 77C255-7 472 13 708 51s444 44 732-30" fill="none" />
      <path className={styles.waveFront} d="M0 80C255-4 472 16 708 54s444 44 732-30V90H0Z" />
    </svg>
  );
}

function Photo({ photo, className, sizes }: { photo: AboutPhoto; className: string; sizes: string }) {
  return <div className={className}><Image src={photo.src} alt={photo.alt} fill sizes={sizes} /></div>;
}

export default function AboutPage() {
  const { preview, milestones } = companyTimeline;
  const assembly = preview ? aboutPhotos.assembly : aboutPhotos.toolroom;
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.heroBanner} aria-hidden="true">
          <Image src="/Banners/About%20us.png" alt="" fill preload sizes="100vw" />
        </div>
        <div className={`${styles.wrap} ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.badge}><Factory aria-hidden="true" />About SANWAY</p>
            <h1 id="about-title">Engineering Excellence.<span>Building Trust.</span></h1>
            <p className={styles.heroDescription}>{SANWAY_BRAND.shortAbout}</p>
            <div className={styles.actions}>
              <AboutLink href="#company-journey">Discover Our Journey</AboutLink>
              <AboutLink href="/manufacturing" warm>Explore Manufacturing</AboutLink>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.intro}`} aria-labelledby="about-company">
        <ScrollReveal from="left">
          <p className={styles.eyebrow}>Who We Are</p>
          <h2 id="about-company">A Trusted Home Appliance &amp; OEM Manufacturing Partner</h2>
          <p>SANWAY is an Indian manufacturer of home and kitchen appliances. Its in-house manufacturing operation supports product development, tooling and quality control for its own products and OEM partners.</p>
          <dl className={styles.stats}>{stats.map(({ value, title, icon: Icon }) => (
            <div key={title}><dt>{title}</dt><dd><AboutCount value={value} /></dd><Icon aria-hidden="true" /></div>
          ))}</dl>
          <AboutLink href="/manufacturing">Our Manufacturing Capabilities</AboutLink>
        </ScrollReveal>
        <div className={styles.photoGrid}>
          {[aboutPhotos.moulding, aboutPhotos.motor, assembly].map((photo, index) => (
            <ScrollReveal key={photo.src} from="scale" delay={index * 0.12}>
              <Photo photo={photo} className={styles.introPhoto} sizes={index === 0 ? "(max-width: 700px) 92vw, 46vw" : "(max-width: 700px) 46vw, 24vw"} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section id="company-journey" className={styles.journey} aria-labelledby="journey-title">
        <Wave variant="journeyEntry" />
        <div className={styles.wrap}>
          <ScrollReveal className={styles.journeyHeader}>
            <p className={styles.eyebrow}>Our Journey</p>
            <h2 id="journey-title">The <span>SANWAY</span> Journey</h2>
            <p>A legacy of vision, leadership and continuous growth.</p>
            {preview && <p className={styles.preview}>About page preview · Timeline dates, names and select imagery are illustrative</p>}
          </ScrollReveal>
          <CompanyTimeline milestones={milestones} preview={preview} />
          <ChevronDown className={styles.journeyEnd} aria-hidden="true" />
        </div>
        <Wave variant="journeyExit" />
      </section>

      <ManufacturingWorkflow photo={assembly} />

      <section className={`${styles.wrap} ${styles.values}`} aria-labelledby="about-values">
        <ScrollReveal>
          <p className={styles.eyebrow}>Our Core Values</p>
          <h2 id="about-values">The Values That Drive Us</h2>
        </ScrollReveal>
        <ul className={styles.valueGrid}>{SANWAY_BRAND.coreValues.map((value, index) => {
          const Icon = valueIcons[index];
          return <li key={value.title}><ScrollReveal className={styles.valueCard} delay={index * 0.1}><Icon aria-hidden="true" /><h3>{value.title}</h3><p>{value.description}</p></ScrollReveal></li>;
        })}</ul>
      </section>

      <section className={`${styles.wrap} ${styles.advantages}`} aria-labelledby="about-advantages">
        <ScrollReveal from="left">
          <p className={styles.eyebrow}>Our Advantage</p>
          <h2 id="about-advantages">Why Leading Brands Choose SANWAY</h2>
          <p>A manufacturing partner that delivers quality, flexibility and long-term value.</p>
          <AboutLink href="/distributor-enquiry" warm>Partner With Us</AboutLink>
        </ScrollReveal>
        <ul className={styles.advantageGrid}>{advantages.map(({ title, description, icon: Icon }, index) => (
          <li key={title}><ScrollReveal className={styles.advantageCard} delay={index * 0.06}><Icon aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></ScrollReveal></li>
        ))}</ul>
      </section>

      <section className={styles.certifications} aria-labelledby="about-certifications">
        <div className={styles.wrap}>
          <ScrollReveal className={styles.center}>
            <p className={styles.eyebrow}>Quality &amp; Compliance</p>
            <h2 id="about-certifications">Product Certifications &amp; <span>Quality Systems</span></h2>
            <p>Certifications and compliance marks apply within the scope of the relevant product documentation.</p>
          </ScrollReveal>
          <ul className={styles.certGrid}>{SANWAY_BRAND.certifications.map((cert, index) => (
            <li key={cert.code} data-certificate={cert.code}><ScrollReveal className={styles.certCard} from="scale" delay={index * 0.1}>
              <Image src={cert.image} alt={`${cert.code} mark`} width={118} height={66} />
              <h3>{cert.title}</h3><p>{cert.scope}</p>
            </ScrollReveal></li>
          ))}</ul>
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="about-contact">
        <Wave variant="contact" />
        <div className={`${styles.wrap} ${styles.contactGrid}`}>
          <ScrollReveal>
            <p className={styles.badge}><BadgeCheck aria-hidden="true" />Let’s Build Together</p>
            <h2 id="about-contact">Your Vision.<br />Our Manufacturing Expertise.</h2>
            <p>Partner with SANWAY for dependable home appliance manufacturing and OEM solutions.</p>
            <AboutLink href="/distributor-enquiry" warm>Start a Conversation</AboutLink>
          </ScrollReveal>
          <ScrollReveal className={styles.contactArt} from="scale">
            <Photo photo={aboutPhotos.mixer} className={styles.contactProduct} sizes="(max-width: 700px) 90vw, 40vw" />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
