import svgPaths from "./svg-6npr66k24g";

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

function LabelPagging() {
  return (
    <div className="relative shrink-0 w-full" data-name="label+pagging">
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex gap-1 items-center justify-start pl-0 pr-8 py-0 relative w-full">
          <div className="basis-0 font-['Udemy_Sans_Web:Bold',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#2a2b3f] text-[16px]">
            <p className="leading-[1.2]">Assigned courses!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-2 grow items-start justify-end min-h-px min-w-px relative shrink-0" data-name="container">
      <LabelPagging />
      <div className="font-['Udemy_Sans_Web:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2a2b3f] text-[14px] w-full">
        <p className="leading-[1.4]">5 users have been assigned courses</p>
      </div>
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
    <div className="absolute box-border content-stretch flex gap-1 items-center justify-center overflow-clip p-[7px] right-[9px] rounded top-2" data-name="icon-only-button">
      <Close />
    </div>
  );
}

export default function ToastSuccess() {
  return (
    <div className="bg-[#ffffff] relative rounded-2xl size-full" data-name="toast-success">
      <div className="relative size-full">
        <div className="box-border content-stretch flex gap-4 items-start justify-start overflow-clip p-[16px] relative size-full">
          <Icon />
          <Container />
          <IconOnlyButton />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#206241] border-solid inset-0 pointer-events-none rounded-2xl shadow-[0px_2px_4px_0px_rgba(6,17,118,0.08),0px_4px_12px_0px_rgba(6,17,118,0.16)]" />
    </div>
  );
}