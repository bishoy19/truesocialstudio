import AppLink from "../../../components/AppLink.jsx";
import PageTitle from "../../../components/PageTitle.jsx";

export default function NotFoundPage() {
  return (
    <main className="mx-auto w-[min(1240px,calc(100%-40px))] pb-[70px] md:w-[min(1240px,calc(100%-64px))] md:pb-[110px] lg:w-[min(1240px,calc(100%-96px))]">
      <PageTitle eyebrow="404 / NOT IN THIS STUDIO">
        This idea
        <br />
        <em>isn't here.</em>
      </PageTitle>
      <AppLink
        to="/work"
        className="inline-flex min-h-[56px] items-center justify-between gap-8 rounded-[40px] border border-brand bg-brand px-[26px] py-[15px] text-[14px] leading-[1.5] font-semibold text-brand-ink hover:bg-brand-hover"
      >
        Explore the studies ↗
      </AppLink>
    </main>
  );
}
