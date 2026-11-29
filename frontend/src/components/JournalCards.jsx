import AppLink from "./AppLink.jsx";

/** 3-column field notes grid shared by HomePage and JournalListPage. */
export default function JournalCards({ notes }) {
  return (
    <div className="grid grid-cols-1 gap-[25px] md:grid-cols-3">
      {notes.map((note, index) => (
        <AppLink
          key={note.id}
          to={"/journal/" + note.slug}
          className="flex min-h-[350px] flex-col rounded-[16px] border border-[#3b4632] bg-[linear-gradient(135deg,#202819,#141b10)] p-8 md:min-h-[370px] md:px-[25px] md:py-[25px] lg:px-[30px] lg:py-[35px]"
        >
          <p className="mb-7 text-[10px] leading-[1.6] font-semibold tracking-[1.8px] text-brand uppercase">
            0{index + 1} / {note.category}
          </p>
          <h3 className="m-0 mt-[22px] mb-[26px] max-w-[260px] text-[38px] leading-[1.2] font-normal tracking-[-0.025em] md:text-[29px] lg:text-[34px]">
            {note.title}
          </h3>
          <p className="mb-[22px] text-[13px] text-studio-muted">
            {note.intro}
          </p>
          <span className="mt-auto text-[12px] text-brand">
            Read the note ↗
          </span>
        </AppLink>
      ))}
    </div>
  );
}
