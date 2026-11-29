import AppLink from "../../../components/AppLink.jsx";
import ArtIllustration from "../../../components/ArtIllustration.jsx";
import PageTitle from "../../../components/PageTitle.jsx";
import { useWorkDetailPage } from "../../../hooks/work/useWorkDetailPage.js";
import NotFoundPage from "../studio/NotFoundPage.jsx";

export default function WorkDetailPage({ path, catalog }) {
  const { campaign } = useWorkDetailPage({ path, catalog });

  if (!campaign) {
    return <NotFoundPage />;
  }

  return (
    <main className="mx-auto w-[min(1240px,calc(100%-40px))] pb-[70px] md:w-[min(1240px,calc(100%-64px))] md:pb-[110px] lg:w-[min(1240px,calc(100%-96px))]">
      <PageTitle
        eyebrow={campaign.category + " / FICTIONAL CAMPAIGN STUDY"}
        sub={campaign.subtitle}
      >
        {campaign.name}
      </PageTitle>
      <ArtIllustration
        item={campaign}
        className="aspect-[1.15] max-h-[620px] md:aspect-[2.2]"
      />
      <section className="grid grid-cols-1 items-start gap-[35px] py-[70px] md:grid-cols-[1fr_1.5fr] md:gap-[55px] md:py-[110px] lg:gap-[100px]">
        <div>
          <h2 className="m-0 mb-[26px] text-[40px] leading-[1.08] font-normal tracking-[-0.045em] md:text-[clamp(36px,4.2vw,62px)]">
            A direction,
            <br />
            <em>not a result.</em>
          </h2>
          <p className="mb-[22px] max-w-[750px] text-[16px] leading-[1.9] text-studio-lead md:text-[19px] md:leading-[1.85]">
            {campaign.summary}
          </p>
          <p className="mb-[22px] text-studio-muted">
            Bundled concept content, not a real client, testimonial or
            performance report.
          </p>
        </div>
        <div className="rounded-[16px] border border-studio-border-soft bg-studio-panel p-[27px] md:p-[34px]">
          <h3 className="m-0 mb-[26px] text-[23px] leading-[1.08] font-normal tracking-[-0.025em]">
            What this study explores
          </h3>
          <ul className="list-disc pl-[22px] text-studio-lead">
            {campaign.tags.map((tag) => (
              <li key={tag} className="my-3">
                {tag}
              </li>
            ))}
          </ul>
          <AppLink
            className="mt-4 inline-flex min-h-[56px] items-center justify-between gap-8 rounded-[40px] border border-brand bg-brand px-[26px] py-[15px] text-[14px] leading-[1.5] font-semibold text-brand-ink hover:bg-brand-hover"
            to={"/mix?campaign=" + campaign.id}
          >
            Try this sample mix ↗
          </AppLink>
        </div>
      </section>
    </main>
  );
}
