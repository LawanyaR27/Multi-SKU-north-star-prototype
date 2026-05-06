import svgPaths from "./svg-kuwr1zd8p6";

function Icon() {
  return (
    <div className="relative shrink-0 size-8" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="icon">
          <path d={svgPaths.p3f8dfa00} fill="var(--fill-0, #206241)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function LabelPadding() {
  return (
    <div className="relative shrink-0 w-full" data-name="label+padding">
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex items-center justify-center pl-0 pr-8 py-0 relative w-full">
          <div className="basis-0 font-['Udemy_Sans_Web:Bold',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#2a2b3f] text-[16px]">
            <p className="leading-[1.2]">We’ve changed the way we display revenue</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="relative rounded-[4px] shrink-0" data-name="button">
      <div className="box-border content-stretch flex gap-1 items-center justify-center overflow-clip px-3 py-[11.5px] relative">
        <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#206241] text-[14px] text-nowrap">
          <p className="[text-overflow:inherit] leading-[1.2] overflow-inherit whitespace-pre">Take action</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#206241] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function SuccessButton() {
  return (
    <div className="content-stretch flex items-start justify-start relative shrink-0" data-name="success-button">
      <Button />
    </div>
  );
}

function Button1() {
  return (
    <div className="box-border content-stretch flex gap-1 items-center justify-center overflow-clip px-1 py-[11.5px] relative rounded-[4px] shrink-0" data-name="button">
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#206241] text-[14px] text-nowrap">
        <p className="[text-overflow:inherit] leading-[1.2] overflow-inherit whitespace-pre">Second action</p>
      </div>
    </div>
  );
}

function SuccessButton1() {
  return (
    <div className="content-stretch flex items-start justify-start relative shrink-0" data-name="success-button">
      <Button1 />
    </div>
  );
}

function CtaGroup() {
  return (
    <div className="content-start flex flex-wrap gap-2 items-start justify-start relative shrink-0 w-full" data-name="cta-group">
      <SuccessButton />
      <SuccessButton1 />
    </div>
  );
}

function Container() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-2 grow items-start justify-end min-h-px min-w-px relative shrink-0" data-name="container">
      <LabelPadding />
      <div className="font-['Udemy_Sans_Web:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2a2b3f] text-[14px] w-full">
        <p className="leading-[1.4]">Your next payment will be transferred to this account</p>
      </div>
      <CtaGroup />
    </div>
  );
}

function Close() {
  return (
    <div className="relative shrink-0 size-5" data-name="close">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="close">
          <path d={svgPaths.p9642f00} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconOnlyButton() {
  return (
    <div className="absolute box-border content-stretch flex gap-1 items-center justify-center overflow-clip p-[7px] right-[9px] rounded-[4px] top-2" data-name="icon-only-button">
      <Close />
    </div>
  );
}

export default function BannerSuccess() {
  return (
    <div className="bg-[#ebfaf4] relative rounded-[16px] size-full" data-name="banner-success">
      <div className="relative size-full">
        <div className="box-border content-stretch flex gap-4 items-start justify-start overflow-clip p-[16px] relative size-full">
          <Icon />
          <Container />
          <IconOnlyButton />
        </div>
      </div>
    </div>
  );
}