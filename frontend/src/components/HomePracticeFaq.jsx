/** Practice loop steps and FAQ accordion for HomePage. */
export default function HomePracticeFaq({ practiceSteps, faqItems }) {
  return (
    <>
      <section className="mx-auto w-[min(1240px,calc(100%-40px))] py-[70px] md:w-[min(1240px,calc(100%-64px))] md:py-[110px] lg:w-[min(1240px,calc(100%-96px))]">
        <p className="mb-7 text-[10px] leading-[1.6] font-semibold tracking-[1.8px] text-brand uppercase">
          A SIMPLE PRACTICE LOOP
        </p>
        <h2 className="m-0 mb-[26px] text-[40px] leading-[1.08] font-normal tracking-[-0.045em] md:text-[clamp(36px,4.2vw,62px)]">
          Think. Shape.
          <br />
          <em>Question. Repeat.</em>
        </h2>
        <div className="mt-[55px] grid grid-cols-1 gap-[25px] md:grid-cols-4 md:gap-5 lg:gap-[35px]">
          {practiceSteps.map((step, index) => (
            <article key={step} className="border-t border-[#445339] pt-5 md:pt-[25px]">
              <span className="text-[12px] text-brand">0{index + 1}</span>
              <h3 className="m-0 mt-5 mb-[26px] text-[27px] leading-[1.35] font-normal tracking-[-0.025em] md:mt-[30px] md:text-[23px]">
                {step}
              </h3>
              <p className="mb-[22px] text-[13px] text-studio-muted md:text-[12px]">
                A learning step, not an order, proposal or campaign launch.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-studio-tinted py-[70px] md:py-[110px]">
        <div className="mx-auto grid w-[min(1240px,calc(100%-40px))] grid-cols-1 items-start gap-[35px] md:w-[min(1240px,calc(100%-64px))] md:grid-cols-[1fr_1.5fr] md:gap-[55px] lg:w-[min(1240px,calc(100%-96px))] lg:gap-[100px]">
          <div>
            <p className="mb-7 text-[10px] leading-[1.6] font-semibold tracking-[1.8px] text-brand uppercase">
              CLEAR ANSWERS / CLEAR LIMITS
            </p>
            <h2 className="m-0 mb-[26px] text-[40px] leading-[1.08] font-normal tracking-[-0.045em] md:text-[clamp(36px,4.2vw,62px)]">
              No hidden
              <br />
              <em>success story.</em>
            </h2>
          </div>
          <div>
            {faqItems.map(({ question, answer }) => (
              <details
                key={question}
                className="border-b border-[#3b4632] py-[22px]"
              >
                <summary className="min-h-8 cursor-pointer text-[17px] md:text-[18px]">
                  {question}
                </summary>
                <p className="mt-5 mb-0 text-[14px] text-studio-muted">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
