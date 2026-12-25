import { useState, useEffect } from "react";
import { X, ArrowRight, ArrowLeft, Check, Calendar, CalendarCheck } from "lucide-react";
import siteConfig from "../../data/siteConfig";
import useDialog from "../../hooks/useDialog";
import { fetchAvailableDays, TIME_SLOTS } from "../../utils/booking";
import "../../styles/home/project-intake-modal.css";

const ROLE_OPTIONS = ["Founder", "CTO / Eng", "Product", "Enterprise", "Other"];
const TYPE_OPTIONS = ["AI & Agents", "Web Application", "Mobile App", "Rapid MVP"];
const STAGE_OPTIONS = ["Idea / Concept", "Early Startup", "Growth / Scaling", "Enterprise"];

export default function ProjectIntakeModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1); // 1: You, 2: Venture, 3: Schedule, 4: Done

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Founder",
    companyName: "",
    type: "AI & Agents",
    stage: "Early Startup",
    selectedDate: "",
    selectedSlot: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [meeting, setMeeting] = useState(null);
  const [availableDays, setAvailableDays] = useState([]);

  const resetForm = () => {
    setStep(1);

    setFormData({
      name: "",
      email: "",
      role: "Founder",
      companyName: "",
      type: "AI & Agents",
      stage: "Early Startup",
      selectedDate: "",
      selectedSlot: "",
    });

    setErrors({});
    setIsSubmitting(false);
  };

  // Days and free times come from the team's calendar when the wizard opens.
  useEffect(() => {
    if (!isOpen) return undefined;
    let cancelled = false;

    fetchAvailableDays().then((days) => {
      if (!cancelled) setAvailableDays(days);
    });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const activeDay =
    availableDays.find((d) => d.date === formData.selectedDate) ||
    availableDays.find((d) => d.slots.length > 0);
  const activeSlot = activeDay?.slots.includes(formData.selectedSlot)
    ? formData.selectedSlot
    : activeDay?.slots[0];

  const close = () => {
    resetForm();
    onClose();
  };
  const dialogRef = useDialog(isOpen, close);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };


  const handleNextStep1 = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Please enter your name";
    if (!formData.email.trim()) {
      errs.email = "Please enter your email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Please enter a valid email";
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStep(2);
  };

  const handleNextStep2 = () => {
    const errs = {};
    if (!formData.companyName.trim()) {
      errs.companyName = "Please enter your company or project name";
    }
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStep(3);
  };

  const handleConfirmSchedule = async () => {
    if (isSubmitting) return;

    if (!activeDay || !activeSlot) {
      setErrors({ submit: "Please pick a day and time." });
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
        const response = await fetch(`${siteConfig.apiBaseUrl}/project-requests`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          role: formData.role,
          companyName: formData.companyName.trim(),
          projectType: formData.type,
          ventureStage: formData.stage,
          selectedDate: activeDay.date,
          selectedTime: activeSlot,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.status === 409) {
        // Someone else took the slot: show what is still free.
        setAvailableDays(await fetchAvailableDays());
      }
      if (!response.ok) {
        throw new Error(data.message || "We couldn’t book that call.");
      }

      setMeeting({ ...data.meeting, day: activeDay, time: activeSlot });
      setStep(4);
    } catch (error) {
      console.error("Project request submission failed:", error);

      setErrors({
        submit:
          error instanceof TypeError
            ? `We couldn’t reach the server. Please try again, or call ${siteConfig.phone}.`
            : error.message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const progressPercent = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <div
      className={`intake-backdrop ${isOpen ? "is-open" : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          close();
        }
      }}
     
      aria-modal="true"
      role="dialog"
    >
      <div className="intake-modal" ref={dialogRef} tabIndex={-1}>
        {/* Minimal Progress Line */}
        {step < 4 && (
          <div className="intake-progress-bar">
            <div
              className="intake-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}

        {/* Modal Header */}
        <div className="intake-modal__header">
          <div>
            {step < 4 && (
              <div className="intake-step-tag">Step {step} of 3</div>
            )}
            <h2 className="intake-modal__title">
              {step === 1 && "Let’s connect"}
              {step === 2 && "About your project"}
              {step === 3 && "Pick a time to meet"}
              {step === 4 && "You’re scheduled!"}
            </h2>
            <p className="intake-modal__subtitle">
              {step === 1 && "Tell us who is leading the build."}
              {step === 2 && "Quick details to help us prepare."}
              {step === 3 && "30-min strategy call with our lead engineers. All times are India time (IST)."}
              {step === 4 && "We sent the meeting invite and link to your email."}
            </p>
          </div>

          <button
            type="button"
            className="intake-modal__close"
            onClick={close}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="intake-modal__body">
          {/* STEP 1: YOU */}
          {step === 1 && (
            <>
              <div className="intake-field">
                <label className="intake-field__label">Your Name</label>
                <input
                  type="text"
                  className={`intake-input ${errors.name ? "has-error" : ""}`}
                  placeholder="e.g. Alex Mercer"
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  autoFocus
                  onKeyDown={(e) => e.key === "Enter" && handleNextStep1()}
                />
                {errors.name && <span className="intake-error-msg">{errors.name}</span>}
              </div>

              <div className="intake-field">
                <label className="intake-field__label">Work Email</label>
                <input
                  type="email"
                  className={`intake-input ${errors.email ? "has-error" : ""}`}
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleNextStep1()}
                />
                {errors.email && <span className="intake-error-msg">{errors.email}</span>}
              </div>

              <div className="intake-field">
                <label className="intake-field__label">Your Role</label>
                <div className="intake-pills-row">
                  {ROLE_OPTIONS.map((role) => (
                    <button
                      key={role}
                      type="button"
                      className={`intake-pill-btn ${formData.role === role ? "is-selected" : ""}`}
                      onClick={() => updateField("role", role)}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* STEP 2: VENTURE */}
          {step === 2 && (
            <>
              <div className="intake-field">
                <label className="intake-field__label">Company or Venture Name</label>
                <input
                  type="text"
                  className={`intake-input ${errors.companyName ? "has-error" : ""}`}
                  placeholder="e.g. Nexus AI"
                  value={formData.companyName}
                  onChange={(e) => updateField("companyName", e.target.value)}
                  autoFocus
                  onKeyDown={(e) => e.key === "Enter" && handleNextStep2()}
                />
                {errors.companyName && (
                  <span className="intake-error-msg">{errors.companyName}</span>
                )}
              </div>

              <div className="intake-field">
                <label className="intake-field__label">What are you looking to build?</label>
                <div className="intake-pills-row">
                  {TYPE_OPTIONS.map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={`intake-pill-btn ${formData.type === type ? "is-selected" : ""}`}
                      onClick={() => updateField("type", type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="intake-field">
                <label className="intake-field__label">Venture Stage</label>
                <div className="intake-pills-row">
                  {STAGE_OPTIONS.map((stage) => (
                    <button
                      key={stage}
                      type="button"
                      className={`intake-pill-btn ${formData.stage === stage ? "is-selected" : ""}`}
                      onClick={() => updateField("stage", stage)}
                    >
                      {stage}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* STEP 3: SCHEDULE */}
          {step === 3 && (
            <>
              <div className="cal-info-badge">
                <Calendar size={15} style={{ color: "var(--accent-text)" }} />
                <span>30 min · Google Meet with a Phronix lead engineer</span>
              </div>

              {availableDays.length === 0 && (
                <p className="intake-modal__subtitle">Loading available times…</p>
              )}

              {availableDays.length > 0 && (
                <div className="intake-field">
                  <label className="intake-field__label">Select Day</label>
                  <div className="cal-days-row">
                    {availableDays.map((day) => (
                      <button
                        key={day.date}
                        type="button"
                        disabled={day.slots.length === 0}
                        title={day.slots.length === 0 ? "Fully booked" : undefined}
                        aria-pressed={activeDay?.date === day.date}
                        className={`cal-day-chip ${activeDay?.date === day.date ? "is-selected" : ""}`}
                        onClick={() => updateField("selectedDate", day.date)}
                      >
                        <span className="cal-day-chip-name">{day.dayName}</span>
                        <span className="cal-day-chip-num">{day.dayNum}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeDay && (
                <div className="intake-field">
                  <label className="intake-field__label">
                    Available Times, IST ({activeDay.dayName}, {activeDay.monthDay})
                  </label>
                  <div className="cal-slots-row">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        disabled={!activeDay.slots.includes(slot)}
                        aria-pressed={activeSlot === slot}
                        className={`cal-slot-chip ${activeSlot === slot ? "is-selected" : ""}`}
                        onClick={() => updateField("selectedSlot", slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {availableDays.length > 0 && !activeDay && (
                <p className="intake-error-msg">
                  All calls this week are booked. Please call {siteConfig.phone} or use the contact form.
                </p>
              )}
              {errors.submit && (
                <div className="intake-error-msg">
                  {errors.submit}
                </div>
              )}
            </>
          )}

          {/* STEP 4: CONFIRMED */}
          {step === 4 && (
            <div className="intake-confirm-screen">
              <div className="intake-confirm-icon">
                <Check size={28} />
              </div>
              <div>
                <h3 style={{ fontSize: "18px", fontWeight: 600, color: "var(--ink)", margin: 0 }}>
                  Discovery Call Confirmed
                </h3>
                <p style={{ fontSize: "13px", color: "var(--ink-soft)", marginTop: "4px" }}>
                  Google Meet link sent to <strong style={{ color: "var(--ink)" }}>{formData.email}</strong>
                </p>
              </div>

              <div className="intake-confirm-card">
                <div>
                  <strong>When:</strong> {meeting?.day.fullDate} at {meeting?.time} IST
                </div>
                <div>
                  <strong>Project:</strong> {formData.companyName || "Your Venture"} ({formData.type})
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px", marginTop: "8px", flexWrap: "wrap", justifyContent: "center" }}>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    marginTop: "8px",
                    flexWrap: "wrap",
                    justifyContent: "center",
                  }}
                >
                  {meeting?.meetUrl && (
                    <a
                      href={meeting.meetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="intake-action-btn intake-action-btn--primary"
                    >
                      Join Google Meet
                    </a>
                  )}

                  {meeting?.calendarUrl && (
                    <a
                      href={meeting.calendarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="intake-action-btn intake-action-btn--ghost"
                    >
                      <CalendarCheck size={15} />
                      View Calendar Event
                    </a>
                  )}

                  <button
                    type="button"
                    className="intake-action-btn intake-action-btn--ghost"
                    onClick={close}
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        {step < 4 && (
          <div className="intake-modal__footer">
            {step > 1 ? (
              <button
                type="button"
                className="intake-action-btn intake-action-btn--ghost"
                onClick={() => setStep((s) => s - 1)}
              >
                <ArrowLeft size={14} /> Back
              </button>
            ) : (
              <button
                type="button"
                className="intake-action-btn intake-action-btn--ghost"
                onClick={close}
              >
                Cancel
              </button>
            )}

            {step === 1 && (
              <button
                type="button"
                className="intake-action-btn intake-action-btn--primary"
                onClick={handleNextStep1}
              >
                Next <ArrowRight size={14} />
              </button>
            )}

            {step === 2 && (
              <button
                type="button"
                className="intake-action-btn intake-action-btn--primary"
                onClick={handleNextStep2}
              >
                Next: Schedule <ArrowRight size={14} />
              </button>
            )}

            {step === 3 && (
              <button
                type="button"
                className="intake-action-btn intake-action-btn--primary"
                onClick={handleConfirmSchedule}
                disabled={isSubmitting || !activeSlot}
              >
                {isSubmitting ? (
                  "Submitting..."
                ) : (
                  <>
                    Confirm Call <Check size={14} />
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
