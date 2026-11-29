import ArtIllustration from "../../../components/ArtIllustration.jsx";
import PageTitle from "../../../components/PageTitle.jsx";
import { useStudioPage } from "../../../hooks/studio/useStudioPage.js";

export default function AboutPage() {
  const { aboutIllustration, aboutParagraphs } = useStudioPage();

  return (
    <main className="mx-auto w-[min(1240px,calc(100%-40px))] pb-[70px] md:w-[min(1240px,calc(100%-64px))] md:pb-[110px] lg:w-[min(1240px,calc(100%-96px))]">
      <PageTitle
        eyebrow="ABOUT THE CONCEPT"
        sub="An independent educational studio. Invented brands, original code, honest limits."
      >
        A little more signal.
        <br />
        <em>A lot less pretending.</em>
      </PageTitle>
      <ArtIllustration
        item={aboutIllustration}
        className="aspect-[1.15] max-h-[620px] md:aspect-[2.2]"
      />
      <section className="max-w-[840px] py-[70px] md:py-[110px]">
        <h2 className="m-0 mb-[26px] text-[40px] leading-[1.08] font-normal tracking-[-0.045em] md:text-[clamp(36px,4.2vw,62px)]">
          A practice space,
          <br />
          not an agency.
        </h2>
        {aboutParagraphs.map((item) => (
          <p
            key={item.text}
            className={
              item.lead
                ? "mb-[22px] max-w-[750px] text-[16px] leading-[1.9] text-studio-lead md:text-[19px] md:leading-[1.85]"
                : "mb-[22px] text-[16px] leading-[1.9] text-studio-muted md:text-[17px]"
            }
          >
            {item.text}
          </p>
        ))}
      </section>
    </main>
  );
}
