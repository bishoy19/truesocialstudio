import AppLink from "../../../components/AppLink.jsx";
import PageTitle from "../../../components/PageTitle.jsx";
import { useServiceDetailPage } from "../../../hooks/services/useServiceDetailPage.js";
import NotFoundPage from "../studio/NotFoundPage.jsx";

export default function ServiceDetailPage({ path, catalog }) {
  const { service } = useServiceDetailPage({ path, catalog });

  if (!service) {
    return <NotFoundPage />;
  }

  return (
    <main className="mx-auto w-[min(1240px,calc(100%-40px))] pb-[70px] md:w-[min(1240px,calc(100%-64px))] md:pb-[110px] lg:w-[min(1240px,calc(100%-96px))]">
      <PageTitle eyebrow={service.category + " / SERVICE STUDY"} sub={service.summary}>
        {service.name}
      </PageTitle>
      <section className="grid grid-cols-1 items-start gap-[35px] py-[70px] md:grid-cols-[1fr_1.5fr] md:gap-[55px] md:py-[110px] lg:gap-[100px]">
        <div className="rounded-[16px] border border-studio-border-soft bg-studio-panel p-[27px] md:p-[34px]">
          <h2 className="m-0 mb-[26px] text-[40px] leading-[1.08] font-normal tracking-[-0.045em] md:text-[clamp(36px,4.2vw,62px)]">
            Inside the exercise.
          </h2>
          <ul className="list-disc pl-[22px] text-studio-lead">
            {service.deliverables.map((deliverable) => (
              <li key={deliverable} className="my-3">
                {deliverable}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-[22px] max-w-[750px] text-[16px] leading-[1.9] text-studio-lead md:text-[19px] md:leading-[1.85]">
            A sample learning framework, not a paid package or engagement.
          </p>
          <p className="mb-[22px] text-studio-muted">
            Static seed detail. No customer results, guarantees or business
            relationship implied.
          </p>
          <AppLink
            className="inline-flex min-h-[56px] items-center justify-between gap-8 rounded-[40px] border border-brand bg-brand px-[26px] py-[15px] text-[14px] leading-[1.5] font-semibold text-brand-ink hover:bg-brand-hover"
            to="/services"
          >
            Compare service studies ↗
          </AppLink>
        </div>
      </section>
    </main>
  );
}
