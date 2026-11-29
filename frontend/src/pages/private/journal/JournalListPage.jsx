import JournalCards from "../../../components/JournalCards.jsx";
import PageTitle from "../../../components/PageTitle.jsx";
import { useJournalListPage } from "../../../hooks/journal/useJournalListPage.js";

export default function JournalListPage({ catalog }) {
  const { notes } = useJournalListPage({ catalog });

  return (
    <main className="mx-auto w-[min(1240px,calc(100%-40px))] pb-[70px] md:w-[min(1240px,calc(100%-64px))] md:pb-[110px] lg:w-[min(1240px,calc(100%-96px))]">
      <PageTitle
        eyebrow="FIELD NOTES"
        sub="Original writing about this fictional studio and its learning tools."
      >
        A clearer way
        <br />
        <em>to think out loud.</em>
      </PageTitle>
      <JournalCards notes={notes} />
    </main>
  );
}
