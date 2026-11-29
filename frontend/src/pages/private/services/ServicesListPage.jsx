import PageTitle from "../../../components/PageTitle.jsx";
import ServiceCard from "../../../components/ServiceCard.jsx";
import { useServicesListPage } from "../../../hooks/services/useServicesListPage.js";

export default function ServicesListPage({ catalog, source }) {
  const {
    services,
    compareCount,
    maxCompareItems,
    comparedServices,
    isCompared,
    isCompareFull,
    onToggleCompare,
    onRemoveCompare,
    onClearCompare,
  } = useServicesListPage({ catalog, source });

  return (
    <main className="mx-auto w-[min(1240px,calc(100%-40px))] pb-[70px] md:w-[min(1240px,calc(100%-64px))] md:pb-[110px] lg:w-[min(1240px,calc(100%-96px))]">
      <PageTitle
        eyebrow="FOUR SERVICE STUDIES"
        sub="Explore the exercises, compare up to three locally. No pricing, quote or real service order."
      >
        Different tools.
        <br />
        <em>One clear intention.</em>
      </PageTitle>
      <p className="mb-[22px] text-[11px] leading-[1.8] text-studio-fine">
        Catalog: {source}
      </p>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {services.map((item) => (
          <ServiceCard
            key={item.id}
            item={item}
            isCompared={isCompared(item.id)}
            isCompareFull={isCompareFull}
            onToggleCompare={onToggleCompare}
          />
        ))}
      </div>
      <section className="py-[70px] md:py-[110px]">
        <h2 className="m-0 mb-[26px] text-[40px] leading-[1.08] font-normal tracking-[-0.045em] md:text-[clamp(36px,4.2vw,62px)]">
          Compare your shortlist.
        </h2>
        <p className="mb-[22px] text-studio-muted">
          Selected {compareCount} of {maxCompareItems}. Stored only in this
          browser.
        </p>
        <button
          type="button"
          className="border-0 border-b border-[#68745c] bg-transparent py-2 text-left text-[12px] text-inherit"
          onClick={onClearCompare}
        >
          Clear comparison
        </button>
        <div className="comparison mt-[30px] grid grid-cols-1 gap-5 md:grid-cols-3">
          {comparedServices.length ? (
            comparedServices.map((service) => (
              <article
                className="panel rounded-[16px] border border-studio-border-soft bg-studio-panel p-[27px] md:p-[34px]"
                key={service.id}
              >
                <h3 className="m-0 mb-[26px] text-[23px] leading-[1.08] font-normal tracking-[-0.025em]">
                  {service.name}
                </h3>
                <p className="mb-[22px] text-[14px] text-studio-muted">
                  {service.summary}
                </p>
                <ul className="list-disc pl-[22px] text-[14px] text-studio-lead">
                  {service.deliverables.map((item) => (
                    <li key={item} className="my-3">
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onRemoveCompare(service.id)}
                  className="min-h-[44px] border-0 border-b border-[#7f9567] bg-transparent p-0 text-[12px] text-[#d6e8bd]"
                >
                  Remove {service.name}
                </button>
              </article>
            ))
          ) : (
            <p className="col-span-full rounded-[12px] border border-dashed border-[#647451] p-[35px] text-studio-muted">
              Choose a service above to compare its sample deliverables.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
