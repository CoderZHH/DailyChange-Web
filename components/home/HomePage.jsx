import { appStoreUrl } from "../../lib/appStore";
import { appImage } from "../../lib/imageAssets";
import { asset, page } from "../../lib/paths";
import SiteFooter from "../site/SiteFooter";
import SiteHeader from "../site/SiteHeader";
import StructuredData from "../site/StructuredData";
import PolaroidChristmasTree from "../christmas/PolaroidChristmasTree";
import AppScreen from "./AppScreen";
import ChangeArchive from "./ChangeArchive";
import HomeMotion from "./HomeMotion";
import TimeRibbon from "./TimeRibbon";
import { homePageCopy } from "./homePageCopy";
import BounceFeatureCards from "./react-bits/BounceFeatureCards";
import ScrollFloat from "./react-bits/ScrollFloat";
import TiltedCard from "./react-bits/TiltedCard";

const SHOW_CHRISTMAS_BANNER = true;

const chapters = [
  { id: "today", number: "01", image: "today-polaroid.jpg", caption: "NO. 001", label: "TODAY" },
  { id: "past", number: "02", image: "past-calendar.jpg", caption: "ONE DAY AT A TIME", label: "PAST" },
  { id: "tomorrow", number: "03", image: "future-message.jpg", caption: "POSTMARK", label: "TOMORROW" },
];

const features = [
  { id: "stickers", image: "sticker-creation.jpg", label: "01 / CREATE" },
  { id: "photoWall", image: "photo-wall.jpg", label: "02 / COLLECT" },
  { id: "diary", image: "diary.jpg", label: "03 / WRITE" },
  { id: "video", image: "video-export.jpg", label: "04 / REVISIT" },
];

function Hero({ copy }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="page-shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> A LITTLE PHOTO, EVERY DAY</p>
          <h1 id="hero-title">
            {copy.title[0]}<br />{copy.title[1]}<span className="hero-emphasis">{copy.emphasis}</span>
          </h1>
          <p className="hero-lede">{copy.description}</p>
          <div className="hero-actions">
            <a className="button button-red" href={appStoreUrl}>{copy.download} <span aria-hidden="true">↗</span></a>
            <a className="hero-secondary" href="#experience">{copy.explore} <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-index" aria-hidden="true">
            {copy.index.map((entry) => <span key={entry}>{entry}</span>)}
          </div>
        </div>
        <div className="hero-art" aria-label={copy.artworkLabel}>
          <span className="hero-art-orbit" aria-hidden="true" />
          <span className="hero-art-note" aria-hidden="true">{copy.note[0]}<br />{copy.note[1]}</span>
          <div className="hero-photo-back"><img {...appImage("past-calendar.jpg")} alt="" /></div>
          <div className="hero-photo-front"><img fetchPriority="high" {...appImage("today-polaroid.jpg")} alt={copy.imageAlt} /></div>
          <span className="hero-art-stamp" aria-hidden="true">KEEP THE DAY<br />DAILYCHANGE</span>
        </div>
      </div>
      {copy.screenshotNote && <p className="screenshot-note page-shell">{copy.screenshotNote}</p>}
      <TimeRibbon />
    </section>
  );
}

function Chapter({ chapter, copy }) {
  const { id, number, image, caption, label } = chapter;
  const titleId = `${id}-title`;
  const reversed = id === "past";
  const text = (
    <div className="chapter-copy">
      <div className="chapter-heading">
        <span className="chapter-number">{number}</span><span className="chapter-en">{copy.label}</span>
      </div>
      <h2 id={titleId}><ScrollFloat>{copy.title[0]}</ScrollFloat><br /><ScrollFloat>{copy.title[1]}</ScrollFloat></h2>
      <p>{copy.description}</p>
      <div className="chapter-aside">{copy.aside}</div>
    </div>
  );
  const media = (
    <div className={`chapter-media ${id}-media`}>
      {id === "today" && <span className="media-halo" aria-hidden="true" />}
      <div className="chapter-screen">
        <TiltedCard amplitude={9}><AppScreen src={image} alt={copy.imageAlt} /></TiltedCard>
      </div>
      <span className="media-caption">{caption} &nbsp; / &nbsp; {label}</span>
    </div>
  );

  return (
    <section className={`chapter chapter-${id}`} aria-labelledby={titleId}>
      <div className={reversed ? "page-shell chapter-grid chapter-grid-reverse" : "page-shell chapter-grid"}>
        {reversed ? <>{media}{text}</> : <>{text}{media}</>}
      </div>
    </section>
  );
}

function Features({ copy }) {
  return (
    <section className="details-section">
      {copy.availability && <p className="page-shell feature-availability">{copy.availability}</p>}
      <div className="page-shell">
        <div className="details-heading">
          <div>
            <div className="section-tag">MORE THAN A PHOTO <span>·</span> {copy.label}</div>
            <h2><ScrollFloat>{copy.title[0]}</ScrollFloat><br /><em><ScrollFloat>{copy.title[1]}</ScrollFloat></em></h2>
          </div>
          <p>{copy.description}</p>
        </div>
        <BounceFeatureCards features={features} cardsCopy={copy.cards} />
      </div>
    </section>
  );
}

function HolidayEditorialBand({ locale }) {
  const english = locale === "en";
  const href = page(english ? "/en/christmas/" : "/christmas/");
  return (
    <section className="holiday-band" aria-labelledby="holiday-band-title">
      <div className="page-shell holiday-band-grid">
        <div className="holiday-band-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            CHRISTMAS 2026
          </p>
          <h2 id="holiday-band-title">
            {english ? (
              <>
                A year of you,
                <br />
                <em>lit up like a tree.</em>
              </>
            ) : (
              <>
                把一整年的自己，
                <br />
                <em>点亮成一棵树。</em>
              </>
            )}
          </h2>
          <p>
            {english
              ? "Every daily frame gathers into a snowy winter town."
              : "每天留下的照片，在雪夜里连成一座冬日小镇。"}
          </p>
          <a className="button button-red" href={href}>
            {english ? "Explore Christmas" : "探索圣诞特辑"} <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="holiday-band-visual">
          <PolaroidChristmasTree
            compact
            label={english ? "DailyChange Christmas Polaroid Tree" : "DailyChange 圣诞拍立得回忆树"}
          />
        </div>
      </div>
    </section>
  );
}

function Closing({ copy }) {
  return (
    <section className="closing-section">
      <div className="page-shell closing-grid">
        <div>
          <p className="eyebrow">A NOTE TO YOUR FUTURE SELF</p>
          <h2>
            <ScrollFloat>{copy.title[0]}</ScrollFloat><br />
            <ScrollFloat>{copy.title[1]}</ScrollFloat><br />
            <em><ScrollFloat>{copy.title[2]}</ScrollFloat></em>
          </h2>
          <p>{copy.description}</p>
        </div>
        <div className="closing-card">
          <img src={asset("/media/brand/app-icon-192.webp")} width="94" height="94" alt={copy.imageAlt} />
          <span className="closing-card-title">DailyChange</span>
          <span>{copy.tagline}</span>
          <a className="store-link" href={appStoreUrl}>{copy.download} <span aria-hidden="true">↗</span></a>
          <small>{copy.availability}</small>
        </div>
      </div>
    </section>
  );
}

export default function HomePage({ locale }) {
  const copy = homePageCopy[locale];
  const english = locale === "en";
  const christmasHref = page(english ? "/en/christmas/" : "/christmas/");

  return (
    <>
      <SiteHeader locale={locale} />
      {SHOW_CHRISTMAS_BANNER && (
        <div className="seasonal-ribbon">
          <a className="page-shell seasonal-ribbon-inner" href={christmasHref}>
            <span className="seasonal-ribbon-text">
              <em aria-hidden="true">✦</em>
              {english
                ? "Christmas 2026 · A year of you, lit up like a tree"
                : "2026 圣诞特辑 · 把一整年的自己，点亮成一棵圣诞树"}
            </span>
            <span className="seasonal-ribbon-cta">
              {english ? "Explore →" : "进入特辑 →"}
            </span>
          </a>
        </div>
      )}
      <HomeMotion />
      <StructuredData locale={locale} />
      <main className={english ? "motion-home english-home" : "motion-home"}>
        <Hero copy={copy.hero} />
        <ChangeArchive locale={locale} />
        {chapters.map((chapter) => (
          <Chapter key={chapter.id} chapter={chapter} copy={copy.chapters[chapter.id]} />
        ))}
        <Features copy={copy.details} />
        {SHOW_CHRISTMAS_BANNER && <HolidayEditorialBand locale={locale} />}
        <Closing copy={copy.closing} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
