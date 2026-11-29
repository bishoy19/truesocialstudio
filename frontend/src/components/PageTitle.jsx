/** Shared page title header with eyebrow, display headline, and optional lead copy. */
export default function PageTitle({ eyebrow, children, sub }) {
  return (
    <header className="pt-[65px] pb-[40px] md:pt-[95px] md:pb-[65px]">
      <p className="mb-7 text-[10px] leading-[1.6] font-semibold tracking-[1.8px] text-brand uppercase">
        {eyebrow}
      </p>
      <h1 className="m-0 max-w-[1040px] text-[49px] leading-[1.08] font-normal tracking-[-0.045em] md:text-[clamp(48px,5.6vw,88px)]">
        {children}
      </h1>
      {sub && (
        <p className="mt-[25px] mb-0 max-w-[750px] text-[16px] leading-[1.9] text-studio-lead md:mt-[32px] md:text-[19px] md:leading-[1.85]">
          {sub}
        </p>
      )}
    </header>
  );
}
