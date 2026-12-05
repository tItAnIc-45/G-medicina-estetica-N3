import { useState } from "react";
import { ArrowLeft, Compass, RotateCcw, ShieldAlert, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/useLanguage";
import { PROMOTIONS, TREATMENTS } from "@/data/treatments";

function resolveRecommendation({ area, goal, availability }) {
  let treatmentId = "bioestimulacion-colageno";
  let promoId = null;
  let reasonKey = "facialFirmeza";

  if (goal === "depilacion") {
    treatmentId = "depilacion-laser-diodo";
    reasonKey = "depilacion";
    if (availability === "paquete" || availability === "progresivo") {
      promoId = "pack-depilacion-inicio";
    }
  } else if (area === "corporal" || (goal === "contorno" && area !== "facial")) {
    if (goal === "firmeza" || availability === "progresivo") {
      treatmentId = "remodelacion-no-invasiva";
      reasonKey = "corporalFirmeza";
    } else {
      treatmentId = "radiofrecuencia-corporal";
      reasonKey = "corporalContorno";
    }
  } else if (area === "laser") {
    if (goal === "luminosidad" || availability === "puntual") {
      treatmentId = "laser-rejuvenecimiento-luminoso";
      reasonKey = "laserLuminosidad";
    } else {
      treatmentId = "laser-fraccionado-piel";
      reasonKey = "laserRenovacion";
    }
    if (availability === "paquete") {
      promoId = "pack-luminosidad-facial";
    }
  } else if (goal === "luminosidad") {
    treatmentId = "peeling-despigmentante";
    reasonKey = "facialLuminosidad";
    if (availability === "paquete") {
      promoId = "pack-luminosidad-facial";
    }
  } else if (goal === "contorno") {
    treatmentId = "armonizacion-suave";
    reasonKey = "facialContorno";
    if (availability === "paquete") {
      promoId = "pack-firmeza-natural";
    }
  } else {
    treatmentId = "bioestimulacion-colageno";
    reasonKey = "facialFirmeza";
    if (availability === "paquete") {
      promoId = "pack-firmeza-natural";
    }
  }

  return { treatmentId, promoId, reasonKey };
}

/**
 * Test orientador de servicios en 3 pasos (sin diagnóstico ni prescripción médica).
 */
export function ServiceAdvisor({ onRequestEvaluation }) {
  const { t } = useLanguage();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({
    area: "",
    goal: "",
    availability: "",
  });

  const steps = t.advisor.steps;
  const isComplete = stepIndex >= steps.length;
  const currentStep = !isComplete ? steps[stepIndex] : null;
  const progressRatio = isComplete
    ? 100
    : Math.round(((stepIndex + 1) / steps.length) * 100);

  const handleSelectOption = (stepId, value) => {
    setAnswers((prev) => ({ ...prev, [stepId]: value }));
    setStepIndex((prev) => prev + 1);
  };

  const handleBack = () => {
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleRestart = () => {
    setAnswers({ area: "", goal: "", availability: "" });
    setStepIndex(0);
  };

  const recommendation = isComplete ? resolveRecommendation(answers) : null;
  const recommendedBase = recommendation
    ? TREATMENTS.find((item) => item.id === recommendation.treatmentId)
    : null;
  const recommendedOverride = recommendedBase
    ? t.treatments.items[recommendedBase.id]
    : null;
  const recommendedTitle = recommendedOverride?.title || recommendedBase?.title || "";
  const recommendedDuration =
    recommendedOverride?.duration || recommendedBase?.duration || "";
  const recommendedCategory = recommendedBase
    ? t.treatments.categories[recommendedBase.category] || recommendedBase.category
    : "";
  const recommendedObjective = recommendedBase
    ? t.treatments.objectives[recommendedBase.objective] || recommendedBase.objective
    : "";

  const suggestedPromoBase =
    recommendation?.promoId
      ? PROMOTIONS.find((promo) => promo.id === recommendation.promoId)
      : null;
  const suggestedPromoOverride = suggestedPromoBase
    ? t.promotions.items[suggestedPromoBase.id]
    : null;
  const suggestedPromoTitle =
    suggestedPromoOverride?.title || suggestedPromoBase?.title || "";
  const suggestedPromoIncludes =
    suggestedPromoOverride?.includes || suggestedPromoBase?.includes || "";

  return (
    <section id="orientador" className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="eyebrow">
            <Compass size={14} aria-hidden="true" />
            {t.advisor.eyebrow}
          </span>
          <h2 className="section-title">{t.advisor.title}</h2>
          <p className="section-subtitle">{t.advisor.subtitle}</p>
        </div>

        <div className="advisor-card">
          <div className="advisor-disclaimer" role="note">
            <ShieldAlert size={17} className="advisor-disclaimer__icon" aria-hidden="true" />
            <p className="advisor-disclaimer__text">
              <strong>{t.advisor.disclaimerTitle}</strong> {t.advisor.disclaimerBody}
            </p>
          </div>

          <div className="advisor-progress">
            <div className="advisor-progress__meta">
              <span>
                {isComplete
                  ? t.advisor.resultTitle
                  : `${t.advisor.stepLabel} ${stepIndex + 1} ${t.advisor.ofLabel} ${steps.length}`}
              </span>
              <span>{progressRatio}%</span>
            </div>
            <div className="advisor-progress__track" aria-hidden="true">
              <div
                className="advisor-progress__fill"
                style={{ width: `${progressRatio}%` }}
              />
            </div>
          </div>

          {!isComplete && currentStep ? (
            <div className="advisor-step">
              <h3 className="advisor-step__question">{currentStep.question}</h3>

              <div className="advisor-options">
                {currentStep.options.map((opt) => {
                  const isSelected = answers[currentStep.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      className={`advisor-option ${
                        isSelected ? "advisor-option--selected" : ""
                      }`}
                      onClick={() => handleSelectOption(currentStep.id, opt.value)}
                    >
                      <span className="advisor-option__title">{opt.label}</span>
                      <span className="advisor-option__hint">{opt.hint}</span>
                    </button>
                  );
                })}
              </div>

              <div className="advisor-nav">
                {stepIndex > 0 ? (
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={handleBack}
                  >
                    <ArrowLeft size={15} aria-hidden="true" />
                    {t.advisor.backBtn}
                  </button>
                ) : (
                  <span />
                )}

                {stepIndex > 0 ? (
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={handleRestart}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    {t.advisor.restartBtn}
                  </button>
                ) : null}
              </div>
            </div>
          ) : recommendation && recommendedBase ? (
            <div className="advisor-result">
              <div className="advisor-result__grid">
                <article className="advisor-match">
                  <span className="badge badge--sage">
                    <Sparkles size={12} aria-hidden="true" />
                    {t.advisor.primaryMatchLabel}
                  </span>
                  <h3 className="advisor-match__title">{recommendedTitle}</h3>
                  <div className="treatment-card__meta">
                    <span className="badge badge--sage">{recommendedCategory}</span>
                    <span className="badge">{recommendedObjective}</span>
                    <span className="badge">{recommendedDuration}</span>
                  </div>
                  <p className="advisor-match__reason">
                    {t.advisor.reasons[recommendation.reasonKey]}
                  </p>
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => onRequestEvaluation(recommendedBase.id)}
                  >
                    {t.advisor.requestTreatmentBtn}
                  </button>
                </article>

                {suggestedPromoBase ? (
                  <article className="advisor-match advisor-match--promo">
                    <span className="promo-card__badge">
                      <Sparkles size={12} aria-hidden="true" />
                      {t.advisor.packageMatchLabel}
                    </span>
                    <h3 className="advisor-match__title">{suggestedPromoTitle}</h3>
                    <p className="advisor-match__reason">{suggestedPromoIncludes}</p>
                    <div className="promo-card__price-box">
                      <span className="promo-card__price">
                        {suggestedPromoBase.price}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() =>
                        onRequestEvaluation(`promo:${suggestedPromoBase.id}`)
                      }
                    >
                      {t.advisor.requestPackageBtn}
                    </button>
                  </article>
                ) : null}
              </div>

              <div className="advisor-nav">
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={handleBack}
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  {t.advisor.backBtn}
                </button>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={handleRestart}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  {t.advisor.restartBtn}
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
