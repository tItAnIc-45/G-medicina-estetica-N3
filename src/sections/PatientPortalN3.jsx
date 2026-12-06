import { useEffect, useState } from "react";
import {
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardCheck,
  LockOpen,
  Search,
  Trash2,
  UserCheck,
} from "lucide-react";
import { useClinicN3 } from "@/context/useClinicN3";
import { useLanguage } from "@/context/useLanguage";

const INITIAL_SPANISH_SAMPLE_NOTES = {
  "SOL-204819":
    "Evaluación médica confirmada (dato de ejemplo). Acudir con el rostro limpio y sin maquillaje.",
  "SOL-204905":
    "Solicitud recibida (dato de ejemplo). Pendiente de validación de disponibilidad y fototipo.",
};

const PROGRESS_CONFIG = {
  pending: { percent: 40, activeIndex: 1, isCompletedAll: false },
  reschedule: { percent: 55, activeIndex: 1, isCompletedAll: false },
  confirmed: { percent: 75, activeIndex: 2, isCompletedAll: false },
  completed: { percent: 100, activeIndex: 3, isCompletedAll: true },
};

const STATUS_BADGE_CLASS = {
  pending: "portal-status-badge--pending",
  confirmed: "portal-status-badge--confirmed",
  reschedule: "portal-status-badge--reschedule",
  completed: "portal-status-badge--completed",
};

function resolveDisplayNote(req, t) {
  const defaultEsNote = INITIAL_SPANISH_SAMPLE_NOTES[req.code];
  if (defaultEsNote && req.staffNote === defaultEsNote) {
    return t.portalN3.tracker.sampleDefaultNotes[req.code] || req.staffNote;
  }
  return req.staffNote || "";
}

function StaffRequestCard({ req, t, onUpdateStatus, onInspect, onRemove }) {
  const resolvedInitialNote = resolveDisplayNote(req, t);
  const [noteDraft, setNoteDraft] = useState(resolvedInitialNote);
  const [isDirty, setIsDirty] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const displayedDraft = isDirty ? noteDraft : resolvedInitialNote;

  const handleSaveNote = (event) => {
    event.preventDefault();
    onUpdateStatus(req.code, req.status, displayedDraft.trim());
    setIsDirty(false);
    setSavedNotice(true);
    window.setTimeout(() => {
      setSavedNotice(false);
    }, 2000);
  };

  return (
    <article className="staff-req-card">
      <div className="staff-req-card__head">
        <div>
          <div className="staff-req-card__code-row">
            <strong className="staff-req-card__code">{req.code}</strong>
            <span
              className={`portal-status-badge ${
                STATUS_BADGE_CLASS[req.status] || STATUS_BADGE_CLASS.pending
              }`}
            >
              {t.portalN3.statuses[req.status] || t.portalN3.statuses.pending}
            </span>
          </div>
          <p className="staff-req-card__patient">
            {req.fullName} • {req.treatment}
          </p>
          <p className="staff-req-card__meta">
            {req.preferredDate} • {req.timeSlot}
          </p>
        </div>

        <button
          type="button"
          className="btn btn--outline btn--sm"
          onClick={() => onInspect(req.code)}
        >
          {t.portalN3.staff.viewTrackerBtn}
        </button>
      </div>

      <form className="staff-req-card__controls" onSubmit={handleSaveNote}>
        <div className="staff-req-card__status-field">
          <label
            htmlFor={`staff-status-${req.code}`}
            className="form-field__label"
          >
            {t.portalN3.staff.statusFieldLabel}
          </label>
          <select
            id={`staff-status-${req.code}`}
            className="form-input"
            value={req.status}
            onChange={(event) => onUpdateStatus(req.code, event.target.value)}
          >
            <option value="pending">{t.portalN3.staffStatusOptions.pending}</option>
            <option value="confirmed">
              {t.portalN3.staffStatusOptions.confirmed}
            </option>
            <option value="reschedule">
              {t.portalN3.staffStatusOptions.reschedule}
            </option>
            <option value="completed">
              {t.portalN3.staffStatusOptions.completed}
            </option>
          </select>
        </div>

        <div className="staff-req-card__note-field">
          <label
            htmlFor={`staff-note-${req.code}`}
            className="form-field__label"
          >
            {t.portalN3.staff.noteFieldLabel}
          </label>
          <div className="staff-req-card__note-row">
            <input
              id={`staff-note-${req.code}`}
              type="text"
              className="form-input"
              placeholder={t.portalN3.staff.notePlaceholder}
              value={displayedDraft}
              onChange={(event) => {
                setIsDirty(true);
                setNoteDraft(event.target.value);
              }}
            />
            <button type="submit" className="btn btn--primary btn--sm">
              {savedNotice ? (
                <>
                  <Check size={14} aria-hidden="true" />
                  {t.portalN3.staff.savedFeedback}
                </>
              ) : (
                t.portalN3.staff.saveNoteBtn
              )}
            </button>
            <button
              type="button"
              className="btn btn--outline btn--sm staff-req-card__delete-btn"
              onClick={() => onRemove(req.code)}
              aria-label={`${t.portalN3.staff.deleteAria}: ${req.code}`}
              title={t.portalN3.staff.deleteBtn}
            >
              <Trash2 size={14} aria-hidden="true" />
              <span>{t.portalN3.staff.deleteBtn}</span>
            </button>
          </div>
        </div>
      </form>
    </article>
  );
}

/**
 * Sección unificada Portal N3: Rastreador de solicitudes SOL-XXXXXX
 * y Portal Staff / Recepción (Demo).
 */
export function PatientPortalN3() {
  const { t } = useLanguage();
  const { requests, updateRequestStatus, removeRequest, trackedFocus } =
    useClinicN3();

  const [activeTab, setActiveTab] = useState("tracker");
  const [searchInput, setSearchInput] = useState("SOL-204819");
  const [searchedCode, setSearchedCode] = useState("SOL-204819");
  const [staffUnlocked, setStaffUnlocked] = useState(false);
  const [staffFilter, setStaffFilter] = useState("all");

  useEffect(() => {
    if (!trackedFocus.trigger || !trackedFocus.code) return;
    setActiveTab("tracker");
    setSearchInput(trackedFocus.code);
    setSearchedCode(trackedFocus.code);
  }, [trackedFocus]);

  const handleTrackSubmit = (event) => {
    event.preventDefault();
    const normalized = searchInput.trim().toUpperCase();
    setSearchInput(normalized);
    setSearchedCode(normalized);
  };

  const handleQuickSample = (code) => {
    setSearchInput(code);
    setSearchedCode(code);
  };

  const handleInspectFromStaff = (code) => {
    setSearchInput(code);
    setSearchedCode(code);
    setActiveTab("tracker");
  };

  const matchedRequest = searchedCode
    ? requests.find((item) => item.code.toUpperCase() === searchedCode) || null
    : null;

  const progress = matchedRequest
    ? PROGRESS_CONFIG[matchedRequest.status] || PROGRESS_CONFIG.pending
    : null;

  const totalCount = requests.length;
  const pendingCount = requests.filter((r) => r.status === "pending").length;
  const confirmedCount = requests.filter((r) => r.status === "confirmed").length;
  const filteredRequests = requests.filter((item) => {
    if (staffFilter === "pending") return item.status === "pending";
    if (staffFilter === "confirmed") return item.status === "confirmed";
    return true;
  });

  return (
    <section id="seguimiento" className="section section--sand">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="eyebrow">
            <ClipboardCheck size={14} aria-hidden="true" />
            {t.portalN3.eyebrow}
          </span>
          <h2 className="section-title">{t.portalN3.title}</h2>
          <p className="section-subtitle">{t.portalN3.subtitle}</p>
        </div>

        <div className="portal-shell">
          <div
            className="portal-tabs"
            role="tablist"
            aria-label={t.portalN3.tabsAria}
          >
            <button
              type="button"
              role="tab"
              id="portal-tab-tracker"
              aria-selected={activeTab === "tracker"}
              aria-controls="portal-panel-tracker"
              className={`portal-tab ${
                activeTab === "tracker" ? "portal-tab--active" : ""
              }`}
              onClick={() => setActiveTab("tracker")}
            >
              <Search size={15} aria-hidden="true" />
              <span>{t.portalN3.tabs.tracker}</span>
            </button>

            <button
              type="button"
              role="tab"
              id="portal-tab-staff"
              aria-selected={activeTab === "staff"}
              aria-controls="portal-panel-staff"
              className={`portal-tab ${
                activeTab === "staff" ? "portal-tab--active" : ""
              }`}
              onClick={() => setActiveTab("staff")}
            >
              <UserCheck size={15} aria-hidden="true" />
              <span>{t.portalN3.tabs.staff}</span>
            </button>
          </div>

          {activeTab === "tracker" ? (
            <div
              id="portal-panel-tracker"
              role="tabpanel"
              aria-labelledby="portal-tab-tracker"
              className="portal-panel"
            >
              <form className="tracker-search" onSubmit={handleTrackSubmit}>
                <label
                  htmlFor="portal-track-input"
                  className="form-field__label"
                >
                  {t.portalN3.tracker.searchLabel}
                </label>
                <div className="tracker-search__row">
                  <input
                    id="portal-track-input"
                    type="text"
                    className="form-input tracker-search__input"
                    placeholder={t.portalN3.tracker.searchPlaceholder}
                    value={searchInput}
                    onChange={(event) => setSearchInput(event.target.value)}
                  />
                  <button type="submit" className="btn btn--primary btn--sm">
                    <Search size={15} aria-hidden="true" />
                    {t.portalN3.tracker.searchBtn}
                  </button>
                </div>
              </form>

              <div className="tracker-quick">
                <span className="tracker-quick__label">
                  {t.portalN3.tracker.quickLabel}
                </span>
                <div className="tracker-quick__btns">
                  <button
                    type="button"
                    className={`filter-pill ${
                      searchedCode === "SOL-204819" ? "filter-pill--active" : ""
                    }`}
                    onClick={() => handleQuickSample("SOL-204819")}
                  >
                    {t.portalN3.tracker.trySample1}
                  </button>
                  <button
                    type="button"
                    className={`filter-pill ${
                      searchedCode === "SOL-204905" ? "filter-pill--active" : ""
                    }`}
                    onClick={() => handleQuickSample("SOL-204905")}
                  >
                    {t.portalN3.tracker.trySample2}
                  </button>
                </div>
              </div>

              {!searchedCode ? (
                <div className="empty-state">{t.portalN3.tracker.idleHint}</div>
              ) : !matchedRequest ? (
                <div className="alert-box alert-box--error" role="status">
                  <strong>{t.portalN3.tracker.notFoundTitle}</strong>
                  <br />
                  {t.portalN3.tracker.notFoundBody}
                </div>
              ) : (
                <div className="tracker-card">
                  <div className="tracker-card__header">
                    <div>
                      <span className="tracker-card__code-label">
                        {t.portalN3.tracker.codeLabel}
                      </span>
                      <h3 className="tracker-card__code">{matchedRequest.code}</h3>
                    </div>
                    <span
                      className={`portal-status-badge ${
                        STATUS_BADGE_CLASS[matchedRequest.status] ||
                        STATUS_BADGE_CLASS.pending
                      }`}
                    >
                      {t.portalN3.statuses[matchedRequest.status] ||
                        t.portalN3.statuses.pending}
                    </span>
                  </div>

                  {matchedRequest.status === "reschedule" ? (
                    <div className="alert-box alert-box--error" role="status">
                      <CalendarClock
                        size={16}
                        style={{
                          display: "inline",
                          verticalAlign: "text-bottom",
                          marginRight: "0.4rem",
                        }}
                        aria-hidden="true"
                      />
                      {t.portalN3.tracker.rescheduleAlert}
                    </div>
                  ) : null}

                  <dl className="tracker-details">
                    <div className="tracker-details__item tracker-details__item--full">
                      <dt>{t.portalN3.tracker.patientLabel}</dt>
                      <dd>{matchedRequest.fullName}</dd>
                    </div>
                    <div className="tracker-details__item tracker-details__item--full">
                      <dt>{t.portalN3.tracker.treatmentLabel}</dt>
                      <dd>{matchedRequest.treatment}</dd>
                    </div>
                    <div className="tracker-details__item">
                      <dt>{t.portalN3.tracker.dateLabel}</dt>
                      <dd>{matchedRequest.preferredDate}</dd>
                    </div>
                    <div className="tracker-details__item">
                      <dt>{t.portalN3.tracker.slotLabel}</dt>
                      <dd>{matchedRequest.timeSlot}</dd>
                    </div>
                  </dl>

                  <div className="tracker-note">
                    <h4 className="tracker-note__heading">
                      {t.portalN3.tracker.noteHeading}
                    </h4>
                    <p className="tracker-note__body">
                      {resolveDisplayNote(matchedRequest, t) ||
                        t.portalN3.tracker.noStaffNote}
                    </p>
                  </div>

                  {progress ? (
                    <div className="tracker-progress">
                      <div className="tracker-progress__header">
                        <span>{t.portalN3.tracker.progressHeading}</span>
                        <span>{progress.percent}%</span>
                      </div>
                      <div
                        className="tracker-progress__bar"
                        aria-hidden="true"
                      >
                        <div
                          className={`tracker-progress__fill tracker-progress__fill--${matchedRequest.status}`}
                          style={{ width: `${progress.percent}%` }}
                        />
                      </div>
                      <ol className="tracker-steps">
                        {t.portalN3.tracker.steps.map((stepLabel, idx) => {
                          const isDone =
                            progress.isCompletedAll || idx < progress.activeIndex;
                          const isCurrent =
                            !progress.isCompletedAll &&
                            idx === progress.activeIndex;
                          return (
                            <li
                              key={stepLabel}
                              className={`tracker-step ${
                                isDone ? "tracker-step--done" : ""
                              } ${isCurrent ? "tracker-step--current" : ""}`}
                            >
                              <span className="tracker-step__dot" aria-hidden="true">
                                {isDone ? <CheckCircle2 size={14} /> : idx + 1}
                              </span>
                              <span className="tracker-step__label">
                                {stepLabel}
                              </span>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          ) : null}

          {activeTab === "staff" ? (
            <div
              id="portal-panel-staff"
              role="tabpanel"
              aria-labelledby="portal-tab-staff"
              className="portal-panel"
            >
              {!staffUnlocked ? (
                <div className="staff-gate">
                  <LockOpen
                    size={28}
                    className="staff-gate__icon"
                    aria-hidden="true"
                  />
                  <h3 className="staff-gate__title">
                    {t.portalN3.staff.gateTitle}
                  </h3>
                  <p className="staff-gate__desc">{t.portalN3.staff.gateDesc}</p>
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => setStaffUnlocked(true)}
                  >
                    {t.portalN3.staff.activateBtn}
                  </button>
                </div>
              ) : (
                <div className="staff-workspace">
                  <div className="staff-banner" role="note">
                    <div className="staff-banner__text">
                      <strong>{t.portalN3.staff.activeBannerTitle}</strong>{" "}
                      {t.portalN3.staff.activeBannerBody}
                    </div>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => setStaffUnlocked(false)}
                    >
                      {t.portalN3.staff.closeBtn}
                    </button>
                  </div>

                  <div
                    className="staff-kpis"
                    role="group"
                    aria-label={t.portalN3.staff.filterAria}
                  >
                    <button
                      type="button"
                      className={`staff-kpi ${
                        staffFilter === "all" ? "staff-kpi--active" : ""
                      }`}
                      aria-pressed={staffFilter === "all"}
                      onClick={() => setStaffFilter("all")}
                    >
                      <span className="staff-kpi__value">{totalCount}</span>
                      <span className="staff-kpi__label">
                        {t.portalN3.staff.kpis.total}
                      </span>
                    </button>
                    <button
                      type="button"
                      className={`staff-kpi ${
                        staffFilter === "pending" ? "staff-kpi--active" : ""
                      }`}
                      aria-pressed={staffFilter === "pending"}
                      onClick={() => setStaffFilter("pending")}
                    >
                      <span className="staff-kpi__value">{pendingCount}</span>
                      <span className="staff-kpi__label">
                        {t.portalN3.staff.kpis.pending}
                      </span>
                    </button>
                    <button
                      type="button"
                      className={`staff-kpi ${
                        staffFilter === "confirmed" ? "staff-kpi--active" : ""
                      }`}
                      aria-pressed={staffFilter === "confirmed"}
                      onClick={() => setStaffFilter("confirmed")}
                    >
                      <span className="staff-kpi__value">{confirmedCount}</span>
                      <span className="staff-kpi__label">
                        {t.portalN3.staff.kpis.confirmed}
                      </span>
                    </button>
                  </div>

                  {filteredRequests.length === 0 ? (
                    <div className="empty-state">
                      <p>
                        {requests.length === 0
                          ? t.portalN3.staff.emptyAll
                          : t.portalN3.staff.emptyByFilter}
                      </p>
                      {staffFilter !== "all" ? (
                        <button
                          type="button"
                          className="btn btn--outline btn--sm"
                          onClick={() => setStaffFilter("all")}
                        >
                          {t.portalN3.staff.showAllBtn}
                        </button>
                      ) : null}
                    </div>
                  ) : (
                    <div className="staff-req-list">
                      {filteredRequests.map((req) => (
                        <StaffRequestCard
                          key={req.code}
                          req={req}
                          t={t}
                          onUpdateStatus={updateRequestStatus}
                          onInspect={handleInspectFromStaff}
                          onRemove={removeRequest}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
