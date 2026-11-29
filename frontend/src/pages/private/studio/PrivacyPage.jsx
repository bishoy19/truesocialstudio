import DataLimitsNotice from "../../../components/DataLimitsNotice.jsx";
import PageTitle from "../../../components/PageTitle.jsx";
import { useStudioPage } from "../../../hooks/studio/useStudioPage.js";

export default function PrivacyPage() {
  const { privacySections } = useStudioPage();

  return (
    <main className="mx-auto w-[min(1240px,calc(100%-40px))] max-w-[840px] pb-[70px] md:w-[min(1240px,calc(100%-64px))] md:pb-[110px] lg:w-[min(1240px,calc(100%-96px))]">
      <PageTitle eyebrow="DATA &amp; DEMO LIMITS">
        Know what
        <br />
        <em>stays behind.</em>
      </PageTitle>
      {privacySections.map((section) => (
        <section key={section.heading}>
          <h2 className="mt-[54px] mb-[26px] text-[29px] leading-[1.08] font-normal tracking-[-0.045em] md:text-[32px]">
            {section.heading}
          </h2>
          {section.paragraphs?.map((text) => (
            <p
              key={text}
              className="mb-[22px] text-[16px] leading-[1.9] text-studio-muted md:text-[17px]"
            >
              {text}
            </p>
          ))}
          {section.paragraphsBeforeNotice?.map((text) => (
            <p
              key={text}
              className="mb-[22px] text-[16px] leading-[1.9] text-studio-muted md:text-[17px]"
            >
              {text}
            </p>
          ))}
          {section.hasDataLimitsNotice && <DataLimitsNotice />}
          {section.paragraphsAfterNotice?.map((text) => (
            <p
              key={text}
              className="mt-[22px] mb-[22px] text-[16px] leading-[1.9] text-studio-muted md:text-[17px]"
            >
              {text}
            </p>
          ))}
        </section>
      ))}
    </main>
  );
}
