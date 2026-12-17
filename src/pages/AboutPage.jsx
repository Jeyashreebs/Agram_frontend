import {
  ArrowDownRight,
  ArrowRight,
  CalendarDays,
  Check,
  GraduationCap,
  Heart,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";

function AboutPage({ content }) {
  const principles = [
    [content.missionTitle, content.missionBody, content.missionFurther, ShieldCheck],
    [content.visionTitle, content.visionBody, content.visionFurther, HeartHandshake],
  ];

  return (
    <div className="about-route">
      <section className="about-route-hero">
        <div className="about-route-hero-pattern" aria-hidden="true" />
        <div className="site-container about-route-hero-main">
          <div className="about-route-hero-copy">
            <nav className="about-breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>{content.aboutEyebrow}</span>
            </nav>
            <p className="about-route-kicker">
              <span />
              {content.whoTitle}
            </p>
            <h1>{content.brandLine}</h1>
            <p className="about-route-summary">{content.storyParagraphs[0]}</p>
            <a className="about-route-scroll" href="#our-story">
              Explore our story
              <ArrowDownRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="about-route-logo-wrap">
            <span className="about-route-logo-orbit" aria-hidden="true" />
            <div className="about-route-logo-card">
              <img
                src="/images/hsd-logo.png"
                alt="Hemophilia Society Dindigul logo"
                width="260"
                height="260"
              />
            </div>
            <div className="about-route-seal">
              <Heart size={15} fill="currentColor" aria-hidden="true" />
              {content.careTagline}
            </div>
          </div>
        </div>
        <div className="site-container about-route-stats">
          {content.strengths.map(([value, label]) => (
            <div className="about-route-stat" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="site-container about-page">
        <section className="about-story-grid" id="our-story" aria-labelledby="about-story-title">
          <div className="about-photo-wrap">
            <img
              className="about-photo"
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1100&q=85"
              alt="Illustrative photograph of people connecting in a community setting"
              loading="lazy"
            />
            <div className="photo-caption">
              <span className="photo-caption-mark">
                <Heart size={17} fill="currentColor" aria-hidden="true" />
              </span>
              <span>2019 · The beginning</span>
            </div>
            <span className="about-photo-accent" aria-hidden="true" />
          </div>
          <div className="about-copy">
            <p className="eyebrow">{content.aboutEyebrow}</p>
            <h2 className="about-subheading" id="about-story-title">{content.historyTitle}</h2>
            <div className="about-story-text">
              {content.storyParagraphs.slice(1).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="principles-grid" aria-label="Our mission and vision">
          {principles.map(([title, body, further, Icon], index) => (
            <article className={`principle-card principle-card-${index + 1}`} key={title}>
              <div className="principle-card-top">
                <span className="principle-card-icon">
                  <Icon size={23} aria-hidden="true" />
                </span>
                <span className="principle-card-number">0{index + 1}</span>
              </div>
              <h2>{title}</h2>
              <p className="principle-lead">{body}</p>
              <p>{further}</p>
            </article>
          ))}
        </section>

        <section className="about-subsection objectives-section" aria-labelledby="objectives-title">
          <div className="about-subsection-heading">
            <p className="eyebrow">{content.aboutEyebrow}</p>
            <h2 id="objectives-title">{content.objectivesTitle}</h2>
            <p>{content.objectivesIntro}</p>
          </div>
          <ol className="objectives-grid">
            {content.objectives.map((objective, index) => (
              <li className="objective-card" key={objective}>
                <span className="objective-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="objective-check">
                  <Check size={15} aria-hidden="true" />
                </span>
                <p>{objective}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="about-subsection activities-section" aria-labelledby="activities-title">
          <div className="about-subsection-heading">
            <p className="eyebrow">{content.aboutEyebrow}</p>
            <h2 id="activities-title">{content.activitiesTitle}</h2>
            <p>{content.activitiesIntro}</p>
          </div>
          <div className="about-activities-grid">
            {content.activities.map(([title, description, Icon], index) => (
              <article className="about-activity-card" key={title}>
                <span className={`about-activity-icon activity-icon-${index + 1}`}>
                  <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="about-activity-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-subsection journey-section" aria-labelledby="journey-title">
          <div className="about-subsection-heading">
            <p className="eyebrow">{content.aboutEyebrow}</p>
            <h2 id="journey-title">{content.journeyTitle}</h2>
            <p>{content.journeyIntro}</p>
          </div>
          <ol className="journey-grid">
            {content.milestones.map(([year, title, detail], index) => (
              <li className="journey-card" key={year}>
                <span className="journey-step">0{index + 1}</span>
                <span className="journey-year">{year}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="about-subsection leadership-section" aria-labelledby="leadership-title">
          <div className="about-subsection-heading leadership-heading">
            <p className="eyebrow">{content.leadershipLabel}</p>
            <h2 id="leadership-title">{content.leadershipTitle}</h2>
            <p>{content.leadershipIntro}</p>
          </div>
          <ul className="leadership-grid">
            {content.leaders.map(([name, role], index) => (
              <li className="leader-card" key={name}>
                <span className="leader-avatar" aria-hidden="true">
                  {index === 7 ? <Stethoscope size={21} /> : <UsersRound size={21} />}
                </span>
                <span className="leader-details">
                  <strong>{name}</strong>
                  <small>{role}</small>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="about-join-card" aria-labelledby="about-join-title">
          <div className="about-join-mark" aria-hidden="true">
            <HeartHandshake size={33} />
          </div>
          <div className="about-join-copy">
            <p className="eyebrow">{content.joinEyebrow}</p>
            <h2 id="about-join-title">{content.joinTitle}</h2>
            {content.joinParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <strong className="about-care-tagline">{content.careTagline}</strong>
          </div>
          <Link className="button button-light" to="/#membership">
            {content.joinAction}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}

export default AboutPage;
