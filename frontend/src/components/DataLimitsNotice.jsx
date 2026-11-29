import AppLink from "./AppLink.jsx";

/** Reusable disclaimer block explaining fictional SQL snapshot boundaries. */
export default function DataLimitsNotice() {
  return (
    <>
      <p className="mb-[22px] text-studio-muted">
        Fictional alias only. No account, public list, restore, edit or
        self-delete. Each save makes a new row. Clear local does not delete SQL
        records.
      </p>
      <AppLink
        to="/privacy"
        className="text-[12px] underline underline-offset-[5px]"
      >
        Read data limits ↗
      </AppLink>
    </>
  );
}
