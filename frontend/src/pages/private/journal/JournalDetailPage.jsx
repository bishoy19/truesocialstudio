import AppLink from "../../../components/AppLink.jsx";
import PageTitle from "../../../components/PageTitle.jsx";
import { useJournalDetailPage } from "../../../hooks/journal/useJournalDetailPage.js";
import NotFoundPage from "../studio/NotFoundPage.jsx";

export default function JournalDetailPage({ path, catalog }) {
  const { note } = useJournalDetailPage({ path, catalog });

  if (!note) {
    return <NotFoundPage />;
  }

  return (
    <main className="mx-auto w-[min(1240px,calc(100%-40px))] max-w-[840px] pb-[70px] md:w-[min(1240px,calc(100%-64px))] md:pb-[110px] lg:w-[min(1240px,calc(100%-96px))]">
      <PageTitle eyebrow={"FIELD NOTE / " + note.category} sub={note.intro}>
        {note.title}
      </PageTitle>
      {note.body.map((paragraph) => (
        <p
          className="mb-[22px] max-w-[750px] text-[16px] leading-[1.9] text-studio-lead md:text-[19px] md:leading-[1.85]"
          key={paragraph}
        >
          {paragraph}
        </p>
      ))}
      <AppLink
        className="mt-[15px] mb-[55px] inline-block border-b border-[#b2cd8f] pb-2 text-[13px]"
        to="/journal"
      >
        ← All notes
      </AppLink>
    </main>
  );
}
