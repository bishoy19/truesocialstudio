import { useEffect, useId, useRef, useState } from "react";
import { subscribeAlerts } from "../helpers/alerts.js";

/**
 * Global native <dialog>-based alert, confirmation, form, and loading host.
 * Never adds role="dialog" or aria-modal (native showModal provides them).
 */
export default function GlobalAlert() {
  const modalRef = useRef(null);
  const titleId = useId();
  const [modalEvent, setModalEvent] = useState(null);
  const [loadingState, setLoadingState] = useState({ open: false, label: "" });
  const [formValues, setFormValues] = useState({});
  const [formError, setFormError] = useState("");

  useEffect(() => {
    return subscribeAlerts((event) => {
      if (event.type === "loading") {
        setLoadingState({ open: event.open, label: event.label || "" });
        return;
      }

      if (event.type === "form") {
        const defaults = Object.fromEntries(
          (event.fields || []).map((f) => [f.name, f.defaultValue ?? ""]),
        );
        setFormValues(defaults);
        setFormError("");
      }
      setModalEvent(event);
    });
  }, []);

  useEffect(() => {
    const dialogEl = modalRef.current;
    if (!dialogEl) return;

    if (modalEvent && !dialogEl.open) {
      dialogEl.showModal();
    } else if (!modalEvent && dialogEl.open) {
      dialogEl.close();
    }
  }, [modalEvent]);

  function finishModal(result) {
    const active = modalEvent;
    if (modalRef.current) {
      modalRef.current.returnValue = "";
    }
    setModalEvent(null);
    active?.resolve(result);
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    if (!modalEvent) return;
    if (modalEvent.type === "form") {
      for (const field of modalEvent.fields || []) {
        if (field.validate) {
          const msg = field.validate(formValues[field.name]);
          if (msg) {
            setFormError(msg);
            return;
          }
        }
      }
      if (modalEvent.validate) {
        const msg = modalEvent.validate(formValues);
        if (msg) {
          setFormError(msg);
          return;
        }
      }
      finishModal(formValues);
    } else {
      finishModal(true);
    }
  }

  return (
    <>
      <dialog
        ref={modalRef}
        aria-labelledby={titleId}
        onCancel={(e) => {
          e.preventDefault();
          finishModal(modalEvent?.type === "confirm" ? false : null);
        }}
        className="m-auto w-[min(460px,calc(100%-32px))] rounded-[16px] border border-studio-border-soft bg-studio-panel p-7 text-studio-text shadow-2xl"
      >
        {modalEvent && (
          <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
            <h1 id={titleId} className="m-0 text-[22px] font-normal">
              {modalEvent.title}
            </h1>
            {modalEvent.message && (
              <p className="m-0 text-[14px] text-studio-muted">
                {modalEvent.message}
              </p>
            )}
            {modalEvent.lead && (
              <p className="m-0 text-[14px] text-studio-muted">
                {modalEvent.lead}
              </p>
            )}
            {modalEvent.type === "form" &&
              (modalEvent.fields || []).map((field) => (
                <label
                  key={field.name}
                  className="block text-[12px] text-[#d4ddc9]"
                >
                  {field.label}
                  <input
                    type={field.kind === "number" ? "number" : "text"}
                    value={formValues[field.name] ?? ""}
                    onChange={(e) =>
                      setFormValues((prev) => ({
                        ...prev,
                        [field.name]: e.target.value,
                      }))
                    }
                    className="mt-2 block min-h-[44px] w-full rounded-[7px] border border-studio-border-strong bg-studio-input px-3 py-2 text-[13px] text-[#eef7e3]"
                  />
                </label>
              ))}
            {formError && (
              <p className="m-0 text-[12px] text-studio-error">{formError}</p>
            )}
            <div className="mt-2 flex justify-end gap-3">
              {(modalEvent.type === "confirm" || modalEvent.type === "form") && (
                <button
                  type="button"
                  autoFocus
                  onClick={() =>
                    finishModal(modalEvent.type === "confirm" ? false : null)
                  }
                  className="min-h-[44px] rounded-[30px] border border-[#49583b] bg-transparent px-5 py-2 text-[13px] text-[#d3dbc9]"
                >
                  {modalEvent.cancelText || "Cancel"}
                </button>
              )}
              <button
                type="submit"
                autoFocus={modalEvent.type === "alert"}
                className="min-h-[44px] rounded-[30px] border border-brand bg-brand px-5 py-2 text-[13px] font-semibold text-brand-ink hover:bg-brand-hover"
              >
                {modalEvent.confirmText || "OK"}
              </button>
            </div>
          </form>
        )}
      </dialog>

      {loadingState.open && (
        <div
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 rounded-[12px] border border-studio-border-soft bg-studio-panel px-5 py-3 text-[13px] text-studio-text shadow-xl"
        >
          {loadingState.label || "Working…"}
        </div>
      )}
    </>
  );
}
