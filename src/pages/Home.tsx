import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useI18n, Emph, Isolate } from '../i18n';
import { DeviceMockup } from '../components/DeviceMockup';
import { Cta } from '../components/Cta';
import { Img } from '../components/Img';
import { SectionHeading } from '../components/SectionHeading';
import { WorkGrid } from '../components/WorkGrid';
import { StatusBadge } from '../components/StatusBadge';
import { CvLink } from '../components/CvLink';
import { ArrowRight } from '../components/Icons';

export default function Home() {
  const { t, c } = useI18n();
  const { profile, products, architectureProjects, education, pmExperience, pmSkills } = c;
  const flashLuz = products.find((p) => p.slug === 'flash-luz');
  const heroScreens = ['screen-home', 'screen-dashboard']
    .map((name) => flashLuz?.screens.find((sc) => sc.src.includes(`/${name}-`)))
    .filter((sc): sc is NonNullable<typeof sc> => Boolean(sc));
  useDocumentMeta('', t.meta.home, '/');

  const studies = education.find((e) => e.id === 'shenkar');

  return (
    <>
      {/* ——— Hero: Product Manager ——— */}
      <section className="home-hero home-hero--pm" aria-labelledby="hero-title">
        <div className="container home-hero__grid">
          <div className="home-hero__text">
            <p className="eyebrow">
              <Isolate text={t.home.heroEyebrow} />
            </p>
            <h1 id="hero-title" className="home-hero__title">
              <Emph parts={t.home.heroTitle} />
            </h1>
            <p className="home-hero__lede">
              <Isolate text={t.home.heroLede} />
            </p>
            <div className="home-hero__actions">
              <Cta to="/technology" variant="solid">
                {t.home.exploreProducts}
              </Cta>
              <CvLink />
            </div>
          </div>
          {flashLuz && heroScreens.length === 2 && (
            <Link to="/technology#flash-luz" className="home-hero__products" aria-label={t.home.heroVisualLabel}>
              <div className="hero-phones">
                <div className="hero-phones__item hero-phones__item--back">
                  <DeviceMockup product={flashLuz} screen={heroScreens[1]} showCaption={false} />
                  <span className="hero-phones__label">{t.home.heroBusiness}</span>
                </div>
                <div className="hero-phones__item hero-phones__item--front">
                  <DeviceMockup product={flashLuz} screen={heroScreens[0]} showCaption={false} priority />
                  <span className="hero-phones__label">{t.home.heroClient}</span>
                </div>
              </div>
              <span className="hero-phones__badge">
                {flashLuz.logo && <Img image={flashLuz.logo} sizes="28px" className="hero-phones__logo" />}
                <span lang="en">{flashLuz.name}</span>
                <span className="hero-phones__live">
                  <span className="status__dot" aria-hidden /> {t.home.heroLive}
                </span>
              </span>
            </Link>
          )}
        </div>
      </section>

      {/* ——— Product & project management experience ——— */}
      <section className="section experience" aria-labelledby="exp-title">
        <div className="container experience__grid">
          <div className="experience__intro">
            <SectionHeading eyebrow={t.home.expEyebrow} id="exp-title" title={<Emph parts={t.home.expTitle} />} />
            <p className="experience__summary">
              <Isolate text={t.home.expSummary} />
            </p>
            <div className="experience__actions">
              <CvLink variant="solid" />
              <Cta to="/contact">{t.home.contactMe}</Cta>
            </div>
          </div>

          <div className="experience__body">
            {pmExperience.map((group) => (
              <div key={group.id}>
                <h3 className="experience__label">{t.home.pmGroups[group.id]}</h3>
                <ul className="offices">
                  {group.roles.map((o) => (
                    <li key={o.id} className="office">
                      <div className="office__head">
                        <span className="office__name">{o.organisation}</span>
                        <span className="office__period">{o.period}</span>
                      </div>
                      <p className="office__role">
                        {o.role}
                        {o.status && (
                          <>
                            {' '}
                            <StatusBadge status={o.status} />
                          </>
                        )}
                      </p>
                      <p className="office__context">
                        <Isolate text={o.context} />
                      </p>
                      <ul className="office__bullets">
                        {o.bullets.map((b) => (
                          <li key={b}>
                            <Isolate text={b} />
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="experience__more experience__more--pm">
              <div>
                <h3 className="experience__label">{t.home.coreSkills}</h3>
                <ul className="skill-tags">
                  {pmSkills.core.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="experience__label">{t.home.tools}</h3>
                <ul className="skill-tags">
                  {pmSkills.tools.map((s) => (
                    <li key={s}>
                      <Isolate text={s} />
                    </li>
                  ))}
                </ul>
              </div>
              {studies && (
                <div>
                  <h3 className="experience__label">{t.home.education}</h3>
                  <ul className="compact-list">
                    <li>
                      <span className="compact-list__main">{studies.programme}</span>
                      <span className="compact-list__meta">
                        {studies.institution} · <span className="ltr">{studies.period}</span>
                      </span>
                      {studies.note && <span className="compact-list__meta">{studies.note}</span>}
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ——— Technology, compact ——— */}
      <section className="section section--warm tech-strip" aria-labelledby="home-tech-title">
        <div className="container">
          <SectionHeading eyebrow={t.home.techEyebrow} id="home-tech-title" title={<Emph parts={t.home.techTitle} />}>
            <Cta to="/technology" variant="text">
              {t.home.allProducts}
            </Cta>
          </SectionHeading>
          <ul className="tech-strip__list">
            {products.filter((p) => p.slug === 'flash-luz' || p.slug === 'flash-design').map((p) => (
              <li key={p.slug}>
                <Link to={`/technology#${p.slug}`} className="tech-card">
                  <div className="tech-card__visual">
                    <DeviceMockup product={p} screen={p.screens[0]} className="device--mini" showCaption={false} />
                  </div>
                  <div className="tech-card__body">
                    <div className="tech-card__head">
                      {p.logo && <Img image={p.logo} sizes="40px" className="tech-card__logo" />}
                      <h3 className="tech-card__name">{p.name}</h3>
                    </div>
                    <StatusBadge status={p.status} />
                    <p className="tech-card__tagline">{p.tagline}</p>
                    <span className="tech-card__more">
                      {p.status === 'Concept' ? t.home.viewConcept : t.home.viewProject} <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ——— Selected architectural work ——— */}
      <section id="work" className="section section--stone work" aria-labelledby="work-title">
        <div className="container">
          <SectionHeading eyebrow={t.home.workEyebrow} id="work-title" title={<Emph parts={t.home.workTitle} />}>
            <Cta to="/architecture#projects" variant="text">
              {t.home.allArchitecture}
            </Cta>
          </SectionHeading>
          <WorkGrid projects={architectureProjects.slice(0, 3)} />
        </div>
      </section>

      {/* ——— Contact CTA ——— */}
      <section className="closing" aria-labelledby="closing-title">
        <div className="container closing__inner">
          <p className="eyebrow">{t.home.contactEyebrow}</p>
          <h2 id="closing-title" className="closing__title">
            <Emph parts={t.home.closingTitle} />
          </h2>
          <div className="closing__actions">
            <Cta to="/contact" variant="solid">
              {t.home.connect}
            </Cta>
            <a className="cta cta--text cta--email" href={`mailto:${profile.email}`}>
              <span className="ltr">{profile.email}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
