import AppLink from "../../../components/AppLink.jsx";
import CampaignCard from "../../../components/CampaignCard.jsx";
import HomeHero from "../../../components/HomeHero.jsx";
import HomeLabFeature from "../../../components/HomeLabFeature.jsx";
import HomePracticeFaq from "../../../components/HomePracticeFaq.jsx";
import JournalCards from "../../../components/JournalCards.jsx";
import ServiceCard from "../../../components/ServiceCard.jsx";
import { useHomePage } from "../../../hooks/home/useHomePage.js";

export default function HomePage({ catalog }) {
  const {
    featuredCampaigns,
    plannerFeatureCampaign,
    services,
    notes,
    practiceSteps,
    faqItems,
    isCompared,
    isCompareFull,
    onToggleCompare,
  } = useHomePage({ catalog });

  return (
    <>
      <HomeHero />

      <section className="mx-auto grid w-[min(1240px,calc(100%-40px))] grid-cols-1 items-start gap-[35px] py-[70px] md:w-[min(1240px,calc(100%-64px))] md:grid-cols-[1fr_1.5fr] md:gap-[55px] md:py-[110px] lg:w-[min(1240px,calc(100%-96px))] lg:gap-[100px]">
        <p className="mb-0 text-[10px] leading-[1.6] font-semibold tracking-[1.8px] text-brand uppercase md:mt-3 md:mb-7">
          THE STUDIO / A PRACTICE SPACE
        </p>
        <div>
          <h2 className="m-0 mb-[26px] text-[40px] leading-[1.08] font-normal tracking-[-0.045em] md:text-[clamp(36px,4.2vw,62px)]">
            Good ideas don't
            <br />
            need to <em>shout.</em>
          </h2>
          <p className="mb-[22px] max-w-[750px] text-[16px] leading-[1.9] text-studio-lead md:text-[19px] md:leading-[1.85]">
            They need a clear point of view, a repeatable system and a little
            space to grow into something useful.
          </p>
          <p className="mb-[22px] text-studio-muted">
            Six invented campaign studies. Four service exercises. One working
            allocation tool. Nothing is posted, bought or sent.
          </p>
          <AppLink
            className="mt-[15px] inline-block border-b border-[#b2cd8f] pb-2 text-[13px]"
            to="/about"
          >
            About this concept ↗
          </AppLink>
        </div>
      </section>

      <section className="bg-studio-tinted py-[70px] md:py-[110px]">
        <div className="mx-auto w-[min(1240px,calc(100%-40px))] md:w-[min(1240px,calc(100%-64px))] lg:w-[min(1240px,calc(100%-96px))]">
          <div className="mb-[35px] block md:mb-[50px] md:flex md:items-end md:justify-between md:gap-[50px]">
            <div>
              <p className="mb-7 text-[10px] leading-[1.6] font-semibold tracking-[1.8px] text-brand uppercase">
                WAYS TO THINK &amp; MAKE
              </p>
              <h2 className="m-0 text-[40px] leading-[1.08] font-normal tracking-[-0.045em] md:text-[clamp(36px,4.2vw,62px)]">
                A system for
                <br />
                <em>better questions.</em>
              </h2>
            </div>
            <AppLink
              className="mt-[25px] inline-block border-b border-[#b2cd8f] pb-2 text-[13px] md:mt-[15px]"
              to="/services"
            >
              All service studies ↗
            </AppLink>
          </div>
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
        </div>
      </section>

      <section className="mx-auto w-[min(1240px,calc(100%-40px))] py-[70px] md:w-[min(1240px,calc(100%-64px))] md:py-[110px] lg:w-[min(1240px,calc(100%-96px))]">
        <div className="mb-[35px] block md:mb-[50px] md:flex md:items-end md:justify-between md:gap-[50px]">
          <div>
            <p className="mb-7 text-[10px] leading-[1.6] font-semibold tracking-[1.8px] text-brand uppercase">
              SELECTED FICTIONAL WORK
            </p>
            <h2 className="m-0 text-[40px] leading-[1.08] font-normal tracking-[-0.045em] md:text-[clamp(36px,4.2vw,62px)]">
              Ideas with a<br />
              <em>point of view.</em>
            </h2>
          </div>
          <AppLink
            className="mt-[25px] inline-block border-b border-[#b2cd8f] pb-2 text-[13px] md:mt-[15px]"
            to="/work"
          >
            All six studies ↗
          </AppLink>
        </div>
        <div className="grid grid-cols-1 gap-[35px] md:grid-cols-3 md:gap-x-[25px] md:gap-y-10">
          {featuredCampaigns.map((item) => (
            <CampaignCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <HomeLabFeature campaign={plannerFeatureCampaign} />
      <HomePracticeFaq practiceSteps={practiceSteps} faqItems={faqItems} />

      <section className="mx-auto w-[min(1240px,calc(100%-40px))] py-[70px] md:w-[min(1240px,calc(100%-64px))] md:py-[110px] lg:w-[min(1240px,calc(100%-96px))]">
        <div className="mb-[35px] block md:mb-[50px] md:flex md:items-end md:justify-between md:gap-[50px]">
          <div>
            <p className="mb-7 text-[10px] leading-[1.6] font-semibold tracking-[1.8px] text-brand uppercase">
              FIELD NOTES
            </p>
            <h2 className="m-0 text-[40px] leading-[1.08] font-normal tracking-[-0.045em] md:text-[clamp(36px,4.2vw,62px)]">
              A little less noise.
              <br />
              <em>A little more thought.</em>
            </h2>
          </div>
          <AppLink
            to="/journal"
            className="mt-[25px] inline-block border-b border-[#b2cd8f] pb-2 text-[13px] md:mt-[15px]"
          >
            All field notes ↗
          </AppLink>
        </div>
        <JournalCards notes={notes} />
      </section>
    </>
  );
}
