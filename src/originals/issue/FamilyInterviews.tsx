/**
 * Feature 02 (P. 04) — The Families Speak.
 * System/Kinfolk-styled short Q&A interviews with both sets of parents, grandparents, and siblings,
 * framed by the elders' blessing column.
 */
import { Reveal, langAttrs, useInvite } from "../core";
import type { FamilyInterview } from "./config";
import { IS } from "./copy";

export interface FamilyInterviewsProps {
  interviews: FamilyInterview[];
}

export function FamilyInterviews({ interviews }: FamilyInterviewsProps) {
  const { config, lang, t } = useInvite();
  const eldersBlessing = config.invocation?.eldersBlessing
    ? t(config.invocation.eldersBlessing)
    : null;

  return (
    <section
      id="interviews"
      className="is-section is-section--vellum is-section--deferred is-interviews"
      aria-labelledby="interviews-heading"
    >
      <div className="is-wrap">
        <Reveal effect="rise">
          <div className="is-spread-head">
            <div className="is-spread-head__meta">
              <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                {t(IS.interviewsEyebrow)}
              </span>
              <span className="is-mono is-folio-tag">{t(IS.pagePrefix)} 04</span>
            </div>
            <h2 id="interviews-heading" className="is-display-lg" {...langAttrs(lang)}>
              {t(IS.secInterviews)}
            </h2>
            <p className="is-standfirst is-spread-head__sub" {...langAttrs(lang)}>
              {t(IS.interviewsStandfirst)}
            </p>
          </div>
        </Reveal>

        {eldersBlessing && (
          <Reveal effect="fade">
            <aside className="is-blessing-banner" aria-label={t(IS.eldersBlessingLabel)}>
              <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                {t(IS.eldersBlessingLabel)}
              </span>
              <p className="is-blessing-banner__text" {...langAttrs(lang)}>
                {eldersBlessing}
              </p>
            </aside>
          </Reveal>
        )}

        <div className="is-interviews__grid">
          {interviews.map((item, idx) => (
            <Reveal key={item.id} effect="rise" className="is-qa-card">
              <header className="is-qa-card__head">
                <div className="is-qa-card__meta">
                  <span className="is-mono is-qa-card__num">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="is-mono is-folio-tag" {...langAttrs(lang)}>
                    {t(item.relation)} · {t(item.city)}
                  </span>
                </div>
                <h3 className="is-qa-card__speaker" {...langAttrs(lang)}>
                  {t(item.speaker)}
                </h3>
              </header>

              <dl className="is-qa-card__dl">
                <div className="is-qa-card__q">
                  <dt className="is-mono is-qa-card__tag" {...langAttrs(lang)}>
                    {t(IS.questionMark)}
                  </dt>
                  <dd {...langAttrs(lang)}>{t(item.question)}</dd>
                </div>
                <div className="is-qa-card__a">
                  <dt className="is-mono is-qa-card__tag" {...langAttrs(lang)}>
                    {t(IS.answerMark)}
                  </dt>
                  <dd className="is-body" {...langAttrs(lang)}>
                    {t(item.answer)}
                  </dd>
                </div>
              </dl>

              <blockquote className="is-qa-card__pull" {...langAttrs(lang)}>
                {t(item.pullQuote)}
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
