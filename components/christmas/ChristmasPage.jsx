import { appStoreUrl } from "../../lib/appStore";
import { asset, page } from "../../lib/paths";
import BlurText from "../home/react-bits/BlurText";
import ClickSpark from "../home/react-bits/ClickSpark";
import Magnet from "../home/react-bits/Magnet";
import ShinyText from "../home/react-bits/ShinyText";
import SiteFooter from "../site/SiteFooter";
import SiteHeader from "../site/SiteHeader";
import ChristmasAdventShowcase from "./ChristmasAdventShowcase";
import ChristmasHeroStage from "./ChristmasHeroStage";
import ChristmasSnowTownTheater from "./ChristmasSnowTownTheater";
import { christmasCopy } from "./christmasCopy";
import "./christmas.css";

export default function ChristmasPage({ locale = "zh" }) {
  const copy = christmasCopy[locale];
  const english = locale === "en";
  const homeHref = page(english ? "/en/" : "/");

  return (
    <>
      <SiteHeader locale={locale} currentPath="/christmas/" />
      <ClickSpark sparkColor="#e2bc72" sparkSize={11} sparkRadius={26} sparkCount={9} duration={480}>
        <main className={english ? "xmas-main xmas-en" : "xmas-main"}>
          {/* ACT 01 · INTERACTIVE IVORY COVER & LIVING 15-POLAROID TREE */}
          <ChristmasHeroStage copy={copy.hero} />

          {/* ACT 02 · MIDNIGHT WINTER FILM (HAIRLINE CINEMA INDEX + SNOW CANVAS) */}
          <ChristmasSnowTownTheater copy={copy.snowTown} />

          {/* ACT 03 · DRAGGABLE POLAROID STACK + INTERACTIVE 25-TILE ADVENT BOARD */}
          <ChristmasAdventShowcase copy={copy.advent} />

          {/* ACT 04 · QUIET COLOPHON WITH SHINY TEXT & MAGNET CTA */}
          <section className="xmas-closing" aria-labelledby="xmas-closing-title">
            <div className="page-shell xmas-closing-inner">
              <div className="xmas-closing-icon">
                <img src={asset("/media/brand/app-icon-192.webp")} width="76" height="76" alt={copy.closing.iconAlt} />
              </div>
              <h2 id="xmas-closing-title">
                <BlurText text={copy.closing.title[0]} delay={38} />
                <br />
                <ShinyText text={copy.closing.title[1]} speed={4.8} />
              </h2>
              <div className="xmas-closing-actions">
                <Magnet padding={48} strength={4.5}>
                  <a className="button xmas-gold-cta" href={appStoreUrl}>
                    {copy.closing.primaryCta} <span aria-hidden="true">↗</span>
                  </a>
                </Magnet>
                <a className="xmas-back-link" href={homeHref}>
                  {copy.closing.secondaryCta}
                </a>
              </div>
            </div>
          </section>
        </main>
      </ClickSpark>
      <SiteFooter locale={locale} />
    </>
  );
}
