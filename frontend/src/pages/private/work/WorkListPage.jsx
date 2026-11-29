import CampaignCard from "../../../components/CampaignCard.jsx";
import PageTitle from "../../../components/PageTitle.jsx";
import { useWorkListPage } from "../../../hooks/work/useWorkListPage.js";

export default function WorkListPage({ catalog, source }) {
  const {
    categories,
    searchQuery,
    setSearchQuery,
    activeCategory,
    selectCategory,
    resetFilters,
    shownCampaigns,
  } = useWorkListPage({ catalog, source });

  return (
    <main className="mx-auto w-[min(1240px,calc(100%-40px))] pb-[70px] md:w-[min(1240px,calc(100%-64px))] md:pb-[110px] lg:w-[min(1240px,calc(100%-96px))]">
      <PageTitle
        eyebrow="FICTIONAL CAMPAIGN STUDIES"
        sub="Six invented brands. Three original art families. No client or performance claims."
      >
        A point of view
        <br />
        <em>worth exploring.</em>
      </PageTitle>
      <label className="block max-w-[500px] text-[12px] text-[#d4ddc9]">
        Search studies
        <input
          placeholder="Try Form"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="mt-2.5 block min-h-[49px] w-full rounded-[7px] border border-studio-border-strong bg-studio-input px-[14px] py-3 text-[13px] text-[#eef7e3]"
        />
      </label>
      <div className="my-7 flex flex-wrap items-center gap-[9px] md:gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={[
              "min-h-[44px] rounded-[30px] border border-[#49583b] px-4 py-2.5 text-[12px] md:px-5 md:text-[13px]",
              activeCategory === category
                ? "bg-brand text-[#19230e]"
                : "bg-transparent text-[#d3dbc9]",
            ].join(" ")}
            onClick={() => selectCategory(category)}
          >
            {category}
          </button>
        ))}
        <button
          type="button"
          className="ml-0 min-h-[44px] border-0 border-b border-[#68745c] bg-transparent py-2 text-left text-[12px] text-inherit md:ml-3"
          onClick={resetFilters}
        >
          Reset filters
        </button>
      </div>
      <p className="mb-[22px] text-[11px] leading-[1.8] text-studio-fine">
        Catalog: {source} · {shownCampaigns.length} studies
      </p>
      <div className="grid grid-cols-1 gap-[35px] md:grid-cols-3 md:gap-x-[25px] md:gap-y-10">
        {shownCampaigns.map((item) => (
          <CampaignCard key={item.id} item={item} />
        ))}
      </div>
      {!shownCampaigns.length && (
        <p className="col-span-full mt-6 rounded-[12px] border border-dashed border-[#647451] p-[35px] text-studio-muted">
          No study matches. Try another word or reset filters.
        </p>
      )}
    </main>
  );
}
