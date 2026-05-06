import svgPaths from "./svg-hwfx8rwqzt";

function Close() {
  return (
    <div className="relative shrink-0 size-6" data-name="close">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="close">
          <path d={svgPaths.p17303f00} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ModalPanelHeader() {
  return (
    <div
      className="box-border content-stretch flex gap-8 items-center justify-end p-0 relative shrink-0 w-full"
      data-name="modal-panel-header"
    >
      <div className="basis-0 font-['Udemy_Sans_Web:Bold',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#2a2b3f] text-[24px]">
        <p className="block leading-[1.2]">Change license for Mehmet</p>
      </div>
      <Close />
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-4" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon">
          <path d={svgPaths.p3a76b200} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Chip() {
  return (
    <div
      className="absolute bg-[#6d28d2] box-border content-stretch flex gap-1 h-7 items-center justify-start left-[437px] min-h-7 px-3 py-1.5 rounded top-[42px]"
      data-name="chip"
    >
      <Icon />
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-center text-nowrap tracking-[0.2004px]">
        <p className="adjustLetterSpacing block leading-[1.2] whitespace-pre">Current</p>
      </div>
    </div>
  );
}

function RadioFilled() {
  return (
    <div className="absolute left-4 size-6 top-[15px]" data-name="radio-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="radio-filled">
          <path d={svgPaths.p16e15180} fill="var(--fill-0, #6D28D2)" id="Vector" />
          <path d={svgPaths.p7ec2d00} fill="var(--fill-0, #2A2B3F)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame25() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] left-12 not-italic p-0 top-4 w-[318px]">
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[21px] justify-center relative shrink-0 text-[#6d28d2] text-[16px] w-full">
        <p className="block leading-[1.2]">Enterprise</p>
      </div>
      <div className="font-['Udemy_Sans_Web:Regular',_sans-serif] h-10 relative shrink-0 text-[#2a2b3f] text-[14px] w-full">
        <p className="block leading-[1.4]">
          Full access to all courses, advanced analytics and premium support with unlimited learning paths
        </p>
      </div>
      <div className="font-['Udemy_Sans_Web:Regular',_sans-serif] h-3.5 relative shrink-0 text-[#6f7390] text-[12px] w-full">
        <p className="block leading-[1.4]">8 licenses available in the pool</p>
      </div>
    </div>
  );
}

function Frame22() {
  return (
    <div className="h-[116px] relative shrink-0 w-full">
      <div className="absolute bg-[#f2efff] h-[116px] left-0 opacity-[1000] rounded-lg top-0 w-[552px]">
        <div
          aria-hidden="true"
          className="absolute border border-[#6d28d2] border-solid inset-0 pointer-events-none rounded-lg"
        />
      </div>
      <Chip />
      <RadioFilled />
      <Frame25 />
    </div>
  );
}

function RadioEmpty() {
  return (
    <div className="absolute left-4 size-6 top-[15px]" data-name="radio-empty">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="radio-empty">
          <path d={svgPaths.p7ec2d00} fill="var(--fill-0, #595C73)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame27() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] left-12 not-italic p-0 top-4 w-[318px]">
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[21px] justify-center relative shrink-0 text-[#2a2b3f] text-[16px] w-full">
        <p className="block leading-[1.2]">Enterprise Pro</p>
      </div>
      <div className="font-['Udemy_Sans_Web:Regular',_sans-serif] h-10 relative shrink-0 text-[#2a2b3f] text-[14px] w-full">
        <p className="block leading-[1.4]">
          Full access to all courses, advanced analytics and premium support with unlimited learning paths
        </p>
      </div>
      <div className="font-['Udemy_Sans_Web:Regular',_sans-serif] h-3.5 relative shrink-0 text-[#6f7390] text-[12px] w-full">
        <p className="block leading-[1.4]">8 licenses available in the pool</p>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="h-[116px] relative shrink-0 w-full">
      <div className="absolute bg-[#ffffff] h-[116px] left-0 opacity-[1000] rounded-lg top-0 w-[552px]">
        <div
          aria-hidden="true"
          className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none rounded-lg"
        />
      </div>
      <RadioEmpty />
      <Frame27 />
    </div>
  );
}

function RadioEmpty1() {
  return (
    <div className="absolute left-4 size-6 top-[15px]" data-name="radio-empty">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="radio-empty">
          <path d={svgPaths.p7ec2d00} fill="var(--fill-0, #595C73)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame28() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] left-12 not-italic p-0 top-4 w-[318px]">
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[21px] justify-center relative shrink-0 text-[#2a2b3f] text-[16px] w-full">
        <p className="block leading-[1.2]">AI Readiness</p>
      </div>
      <div className="font-['Udemy_Sans_Web:Regular',_sans-serif] h-10 relative shrink-0 text-[#2a2b3f] text-[14px] w-full">
        <p className="block leading-[1.4]">
          Full access to all courses, advanced analytics and premium support with unlimited learning paths
        </p>
      </div>
      <div className="font-['Udemy_Sans_Web:Regular',_sans-serif] h-3.5 relative shrink-0 text-[#6f7390] text-[12px] w-full">
        <p className="block leading-[1.4]">8 licenses available in the pool</p>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="h-[116px] relative shrink-0 w-full">
      <div className="absolute bg-[#ffffff] h-[116px] left-0 opacity-[1000] rounded-lg top-0 w-[552px]">
        <div
          aria-hidden="true"
          className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none rounded-lg"
        />
      </div>
      <RadioEmpty1 />
      <Frame28 />
    </div>
  );
}

function RadioEmpty2() {
  return (
    <div className="absolute left-4 size-6 top-[15px]" data-name="radio-empty">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="radio-empty">
          <path d={svgPaths.p7ec2d00} fill="var(--fill-0, #595C73)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame29() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] left-12 not-italic p-0 top-4 w-[318px]">
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[21px] justify-center relative shrink-0 text-[#2a2b3f] text-[16px] w-full">
        <p className="block leading-[1.2]">AI Growth</p>
      </div>
      <div className="font-['Udemy_Sans_Web:Regular',_sans-serif] h-10 relative shrink-0 text-[#2a2b3f] text-[14px] w-full">
        <p className="block leading-[1.4]">
          Full access to all courses, advanced analytics and premium support with unlimited learning paths
        </p>
      </div>
      <div className="font-['Udemy_Sans_Web:Regular',_sans-serif] h-3.5 relative shrink-0 text-[#6f7390] text-[12px] w-full">
        <p className="block leading-[1.4]">8 licenses available in the pool</p>
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="h-[116px] relative shrink-0 w-full">
      <div className="absolute bg-[#ffffff] h-[116px] left-0 opacity-[1000] rounded-lg top-0 w-[552px]">
        <div
          aria-hidden="true"
          className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none rounded-lg"
        />
      </div>
      <RadioEmpty2 />
      <Frame29 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame22 />
      <Frame23 />
      <Frame24 />
      <Frame30 />
    </div>
  );
}

export default function Modal() {
  return (
    <div className="bg-[#ffffff] relative rounded-2xl size-full" data-name="modal">
      <div className="flex flex-col items-end relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-end justify-start p-[24px] relative size-full">
          <ModalPanelHeader />
          <Frame26 />
          <div className="flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[30px] justify-center leading-[0] not-italic relative shrink-0 text-[#6d28d2] text-[0px] w-full">
            <p className="[text-decoration-line:underline] [text-decoration-skip-ink:none] [text-decoration-style:solid] [text-underline-position:from-font] block leading-[1.4] text-[16px]">
              Learn more about licenses
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}