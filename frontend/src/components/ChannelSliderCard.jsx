/** Single channel slider card inside MixLabPage. */
export default function ChannelSliderCard({ channel, index, points, onChange }) {
  const inputId = "channel-" + channel.id;

  return (
    <article className="rounded-[14px] border border-[#394330] bg-studio-channel p-[25px] md:p-[22px] lg:p-[25px]">
      <div>
        <p className="mb-[18px] text-[8px] leading-[1.6] font-semibold tracking-[1.8px] text-brand uppercase md:mb-7">
          0{index + 1} / SAMPLE FORMAT
        </p>
        <h3 className="m-0 mb-[15px] text-[27px] leading-[1.3] font-normal tracking-[-0.025em] md:text-[22px]">
          {channel.name}
        </h3>
        <p className="mb-[22px] text-[13px] leading-[1.8] text-studio-muted md:text-[12px]">
          {channel.hint}
        </p>
      </div>
      <div className="mt-7 flex items-center justify-between gap-2.5">
        <label
          htmlFor={inputId}
          className="block text-[11px] text-[#bdc7b2] md:text-[9px]"
        >
          {channel.name} points
        </label>
        <b className="text-[14px] whitespace-nowrap text-brand md:text-[12px]">
          {points} pts
        </b>
      </div>
      <input
        id={inputId}
        type="range"
        min="0"
        max="100"
        step="5"
        value={points}
        onChange={(e) => onChange(channel.id, e.target.value)}
        className="mt-2.5 min-h-[30px] w-full border-0 bg-transparent p-0 accent-brand"
      />
    </article>
  );
}
