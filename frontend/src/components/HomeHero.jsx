import AppLink from "./AppLink.jsx";
import ArtIllustration from "./ArtIllustration.jsx";

/** Hero section and ticker strip for HomePage. */
export default function HomeHero() {
  return (
    <>
      <section className="overflow-hidden pt-[60px] pb-[65px] md:pt-[90px] md:pb-[100px]">
        <div className="mx-auto grid w-[min(1240px,calc(100%-40px))] grid-cols-1 items-center gap-[35px] md:w-[min(1240px,calc(100%-64px))] md:grid-cols-2 lg:w-[min(1240px,calc(100%-96px))] lg:gap-[70px]">
          <div>
            <p className="mb-7 inline-block rounded-[20px] border border-[#42552b] bg-studio-pill px-4 py-[9px] text-[8px] leading-[1.6] font-semibold tracking-[1px] text-brand uppercase md:text-[10px] md:tracking-[1.2px]">
              INDEPENDENT SOCIAL STRATEGY CONCEPT
            </p>
            <h1 className="m-0 mb-[26px] text-[61px] leading-[1.08] font-normal tracking-[-0.045em] md:text-[clamp(48px,5.6vw,88px)]">
              Make room
              <br />
              for the <em>signal.</em>
            </h1>
            <p className="mb-[22px] max-w-[480px] text-[16px] leading-[1.9] text-studio-lead md:text-[19px] md:leading-[1.85]">
              Less noise. More intention. A fictional studio exploring the
              shape of good ideas.
            </p>
            <div className="my-8 flex flex-wrap items-center gap-[22px] md:gap-7">
              <AppLink
                className="inline-flex min-h-[56px] items-center justify-between gap-8 rounded-[40px] border border-brand bg-brand px-[26px] py-[15px] text-[14px] leading-[1.5] font-semibold text-brand-ink hover:bg-brand-hover"
                to="/mix"
              >
                Build a sample mix <span className="text-[22px]">↗</span>
              </AppLink>
              <AppLink to="/work" className="text-[13px]">
                Explore the studies ↗
              </AppLink>
            </div>
            <p className="mb-[22px] text-[10px] leading-[1.8] text-studio-fine md:text-[11px]">
              No real clients. No growth promises. No connected accounts.
            </p>
          </div>
          <div className="relative px-3 pt-[25px] pb-[35px] md:pt-[35px] md:pr-[5px] md:pb-[50px] md:pl-[25px]">
            <ArtIllustration hero />
            <div className="absolute top-0 left-0 flex items-center gap-[13px] rounded-[12px] border border-[#48563b] bg-[#1b2517] p-[14px] text-[11px] shadow-[0_15px_45px_#0003] md:top-[8%] md:-left-[5%] md:px-[22px] md:py-[18px] md:text-[13px]">
              <span className="h-2 w-2 rounded-full bg-brand shadow-[0_0_20px_#c4f468]" />{" "}
              A clearer direction.
            </div>
            <div className="absolute right-0 bottom-2.5 flex items-center gap-[13px] rounded-[12px] border border-[#48563b] bg-[#1b2517] p-[14px] text-[13px] shadow-[0_15px_45px_#0003] md:-right-[4%] md:bottom-0 md:px-[22px] md:py-[18px]">
              <b className="text-[40px] leading-none font-normal tracking-[-3px] text-brand md:text-[52px]">
                100
              </b>
              <span className="text-[10px] leading-[1.7] text-[#bdc8b2]">
                sample effort points
                <br />
                not money or reach
              </span>
            </div>
          </div>
        </div>
      </section>
      <div
        className="bg-brand px-3 py-5 text-center text-[9px] leading-[2.2] tracking-[1px] [word-spacing:2px] text-[#1e2b10] md:p-[22px] md:text-[11px] md:[word-spacing:4px] lg:text-[14px] lg:[word-spacing:12px]"
        aria-hidden="true"
      >
        THINK CLEARER{" "}
        <span className="mx-2 align-middle text-[18px] md:mx-[15px] lg:mx-[30px] lg:text-[26px]">
          ✳
        </span>{" "}
        MAKE WITH INTENTION{" "}
        <span className="mx-2 align-middle text-[18px] md:mx-[15px] lg:mx-[30px] lg:text-[26px]">
          ✳
        </span>{" "}
        LEAVE ROOM TO LEARN{" "}
        <span className="mx-2 align-middle text-[18px] md:mx-[15px] lg:mx-[30px] lg:text-[26px]">
          ✳
        </span>
      </div>
    </>
  );
}
