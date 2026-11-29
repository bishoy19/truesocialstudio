const LOADING_DELAY_MS = 400;
const LOADING_MIN_HOLD_MS = 300;

let listener = null;
let pendingQueue = [];

/** Subscribes GlobalAlert to alert, confirm, form, and loading events. */
export function subscribeAlerts(fn) {
  listener = fn;
  if (pendingQueue.length > 0 && listener) {
    const queued = [...pendingQueue];
    pendingQueue = [];
    queued.forEach((event) => listener(event));
  }
  return () => {
    if (listener === fn) {
      listener = null;
    }
  };
}

function emit(event) {
  if (listener) {
    listener(event);
  } else {
    pendingQueue.push(event);
  }
}

/** Shows an informational modal dialog through GlobalAlert. */
export function showAlert({ title, message, confirmText = "OK", tone = "info" }) {
  return new Promise((resolve) => {
    emit({
      type: "alert",
      title,
      message,
      confirmText,
      tone,
      resolve,
    });
  });
}

/** Shows a confirmation modal dialog through GlobalAlert. */
export function showConfirm({
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
}) {
  return new Promise((resolve) => {
    emit({
      type: "confirm",
      title,
      message,
      confirmText,
      cancelText,
      resolve,
    });
  });
}

/** Shows a declarative form dialog through GlobalAlert. */
export function showFormDialog({
  title,
  lead,
  fields = [],
  confirmText = "Save",
  cancelText = "Cancel",
  validate,
}) {
  return new Promise((resolve) => {
    emit({
      type: "form",
      title,
      lead,
      fields,
      confirmText,
      cancelText,
      validate,
      resolve,
    });
  });
}

/**
 * Wraps an async write request with a delayed blocking indicator:
 * waits 400ms before showing, and holds at least 300ms once shown so
 * fast requests never flash. Always hides in finally and rethrows unchanged.
 */
export async function withLoading(label, asyncFn) {
  let shownAt = 0;
  let visible = false;

  const timerId = setTimeout(() => {
    visible = true;
    shownAt = Date.now();
    emit({ type: "loading", open: true, label });
  }, LOADING_DELAY_MS);

  try {
    return await asyncFn();
  } finally {
    clearTimeout(timerId);
    if (visible) {
      const elapsed = Date.now() - shownAt;
      if (elapsed < LOADING_MIN_HOLD_MS) {
        await new Promise((r) => setTimeout(r, LOADING_MIN_HOLD_MS - elapsed));
      }
      emit({ type: "loading", open: false, label: "" });
    }
  }
}
