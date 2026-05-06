import svgPaths from "./svg-2zql0lptff";

function Expand() {
  return (
    <div className="relative shrink-0 size-5" data-name="expand">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="expand">
          <path d={svgPaths.p341a9300} fill="var(--fill-0, #33364A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconOnlyButton() {
  return (
    <div className="bg-[#ffffff] relative rounded shrink-0" data-name="icon-only-button">
      <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center overflow-clip p-[10px] relative">
        <Expand />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#9194ac] border-solid inset-0 pointer-events-none rounded"
      />
    </div>
  );
}

function More() {
  return (
    <div className="relative shrink-0 size-5" data-name="more">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="more">
          <path d={svgPaths.paee1080} fill="var(--fill-0, #33364A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconOnlyButton1() {
  return (
    <div className="bg-[#ffffff] relative rounded shrink-0" data-name="icon-only-button">
      <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center overflow-clip p-[10px] relative">
        <More />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#9194ac] border-solid inset-0 pointer-events-none rounded"
      />
    </div>
  );
}

function Frame62() {
  return (
    <div className="absolute box-border content-stretch flex flex-row gap-[11px] items-center justify-start left-[931px] p-0 top-[23px]">
      <IconOnlyButton />
      <IconOnlyButton1 />
    </div>
  );
}

function Group397() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] ml-0 mt-0 place-items-start relative">
      <div className="[grid-area:1_/_1] bg-[#ffffff] h-40 ml-0 mt-0 relative rounded-lg w-[305px]">
        <div
          aria-hidden="true"
          className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none rounded-lg"
        />
      </div>
      <div className="[grid-area:1_/_1] bg-[#f6f7f9] h-[37px] ml-px mt-px rounded-tl-[7px] rounded-tr-[7px] w-[303px]" />
      <div className="[grid-area:1_/_1] flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[21.754px] justify-center ml-[13px] mt-[19.389px] not-italic relative text-[#595c73] text-[14px] text-left translate-y-[-50%] w-[125px]">
        <p className="block leading-[1.2]">Enterprise license</p>
      </div>
    </div>
  );
}

function ProgressBar() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-1.5 items-start justify-start min-h-px min-w-px p-0 relative rounded-[100000px] shrink-0"
      data-name="progress-bar"
    >
      <div className="bg-[#1ea863] h-1.5 opacity-20 rounded-[100000px] shrink-0 w-full" data-name="progress-base" />
      <div
        className="absolute bg-[#1ea863] bottom-0 left-0 right-[31.08%] rounded-[100000px] top-0"
        data-name="progress-current"
      />
    </div>
  );
}

function ProgressBase() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full"
      data-name="progress-base"
    >
      <ProgressBar />
      <div className="-webkit-box css-8zh1cr font-['Udemy_Sans_Web:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2a2b3f] text-[0px] text-nowrap text-right tracking-[0.2004px]">
        <p className="adjustLetterSpacing block font-['Udemy_Sans_Web:Regular',_sans-serif] leading-[1.2] text-[12px] whitespace-pre">
          75%
        </p>
      </div>
    </div>
  );
}

function LicenseInfoContent() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="License Info Content"
    >
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[23px] justify-center leading-[0] not-italic relative shrink-0 text-[#595c73] text-[14px] text-left w-full">
        <p className="block leading-[1.2]">52 of 80 used</p>
      </div>
      <ProgressBase />
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[23px] justify-center leading-[0] not-italic relative shrink-0 text-[#595c73] text-[14px] text-left w-full">
        <p className="block leading-[1.4]">28 remaining</p>
      </div>
    </div>
  );
}

function Frame64() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col gap-4 items-end justify-start ml-4 mt-14 p-0 relative w-[271px]">
      <LicenseInfoContent />
    </div>
  );
}

function Group398() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <Group397 />
      <Frame64 />
    </div>
  );
}

function Group402() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] ml-0 mt-0 place-items-start relative">
      <div className="[grid-area:1_/_1] bg-[#ffffff] h-40 ml-0 mt-0 relative rounded-lg w-[305px]">
        <div
          aria-hidden="true"
          className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none rounded-lg"
        />
      </div>
      <div className="[grid-area:1_/_1] bg-[#f6f7f9] h-[37px] ml-px mt-px rounded-tl-[7px] rounded-tr-[7px] w-[303px]" />
      <div className="[grid-area:1_/_1] flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[21.754px] justify-center ml-[13px] mt-[19.389px] not-italic relative text-[#595c73] text-[14px] text-left translate-y-[-50%] w-[125px]">
        <p className="block leading-[1.2]">Enterprise Pro</p>
      </div>
    </div>
  );
}

function ProgressBar1() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-1.5 items-start justify-start min-h-px min-w-px p-0 relative rounded-[100000px] shrink-0"
      data-name="progress-bar"
    >
      <div className="bg-[#1ea863] h-1.5 opacity-20 rounded-[100000px] shrink-0 w-full" data-name="progress-base" />
      <div
        className="absolute bg-[#1ea863] bottom-0 left-0 right-[31.08%] rounded-[100000px] top-0"
        data-name="progress-current"
      />
    </div>
  );
}

function ProgressBase1() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full"
      data-name="progress-base"
    >
      <ProgressBar1 />
      <div className="-webkit-box css-8zh1cr font-['Udemy_Sans_Web:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2a2b3f] text-[0px] text-nowrap text-right tracking-[0.2004px]">
        <p className="adjustLetterSpacing block font-['Udemy_Sans_Web:Regular',_sans-serif] leading-[1.2] text-[12px] whitespace-pre">
          75%
        </p>
      </div>
    </div>
  );
}

function LicenseInfoContent1() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="License Info Content"
    >
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[23px] justify-center leading-[0] not-italic relative shrink-0 text-[#595c73] text-[14px] text-left w-full">
        <p className="block leading-[1.2]">52 of 80 used</p>
      </div>
      <ProgressBase1 />
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[23px] justify-center leading-[0] not-italic relative shrink-0 text-[#595c73] text-[14px] text-left w-full">
        <p className="block leading-[1.4]">28 remaining</p>
      </div>
    </div>
  );
}

function Frame66() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col gap-4 items-end justify-start ml-4 mt-14 p-0 relative w-[271px]">
      <LicenseInfoContent1 />
    </div>
  );
}

function Group399() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <Group402 />
      <Frame66 />
    </div>
  );
}

function Group404() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] ml-0 mt-0 place-items-start relative">
      <div className="[grid-area:1_/_1] bg-[#ffffff] h-40 ml-0 mt-0 relative rounded-lg w-[305px]">
        <div
          aria-hidden="true"
          className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none rounded-lg"
        />
      </div>
      <div className="[grid-area:1_/_1] bg-[#f6f7f9] h-[37px] ml-px mt-px rounded-tl-[7px] rounded-tr-[7px] w-[303px]" />
      <div className="[grid-area:1_/_1] flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[21.754px] justify-center ml-[13px] mt-[19.389px] not-italic relative text-[#595c73] text-[14px] text-left translate-y-[-50%] w-[125px]">
        <p className="block leading-[1.2]">AI Readiness</p>
      </div>
    </div>
  );
}

function ProgressBar2() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-1.5 items-start justify-start min-h-px min-w-px p-0 relative rounded-[100000px] shrink-0"
      data-name="progress-bar"
    >
      <div className="bg-[#1ea863] h-1.5 opacity-20 rounded-[100000px] shrink-0 w-full" data-name="progress-base" />
      <div
        className="absolute bg-[#1ea863] bottom-0 left-0 right-[31.08%] rounded-[100000px] top-0"
        data-name="progress-current"
      />
    </div>
  );
}

function ProgressBase2() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full"
      data-name="progress-base"
    >
      <ProgressBar2 />
      <div className="-webkit-box css-8zh1cr font-['Udemy_Sans_Web:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2a2b3f] text-[0px] text-nowrap text-right tracking-[0.2004px]">
        <p className="adjustLetterSpacing block font-['Udemy_Sans_Web:Regular',_sans-serif] leading-[1.2] text-[12px] whitespace-pre">
          75%
        </p>
      </div>
    </div>
  );
}

function LicenseInfoContent2() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="License Info Content"
    >
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[23px] justify-center leading-[0] not-italic relative shrink-0 text-[#595c73] text-[14px] text-left w-full">
        <p className="block leading-[1.2]">52 of 80 used</p>
      </div>
      <ProgressBase2 />
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[23px] justify-center leading-[0] not-italic relative shrink-0 text-[#595c73] text-[14px] text-left w-full">
        <p className="block leading-[1.4]">28 remaining</p>
      </div>
    </div>
  );
}

function Frame67() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col gap-4 items-end justify-start ml-4 mt-14 p-0 relative w-[276px]">
      <LicenseInfoContent2 />
    </div>
  );
}

function Group400() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <Group404 />
      <Frame67 />
    </div>
  );
}

function Frame65() {
  return (
    <div className="absolute box-border content-stretch flex flex-row gap-4 items-start justify-start leading-[0] left-8 p-0 top-[120px] w-[948px]">
      <Group398 />
      <Group399 />
      <Group400 />
    </div>
  );
}

function Group405() {
  return (
    <div className="absolute contents left-[31px] top-[296px]">
      <div className="absolute bg-[#ffffff] h-40 left-[31px] rounded-lg top-[296px] w-[305px]">
        <div
          aria-hidden="true"
          className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none rounded-lg"
        />
      </div>
      <div className="absolute bg-[#f6f7f9] h-[37px] left-8 rounded-tl-[7px] rounded-tr-[7px] top-[297px] w-[303px]" />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[21.754px] justify-center leading-[0] left-11 not-italic text-[#595c73] text-[14px] text-left top-[315.39px] translate-y-[-50%] w-[125px]">
        <p className="block leading-[1.2]">AI Readiness</p>
      </div>
    </div>
  );
}

function ProgressBar3() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-1.5 items-start justify-start min-h-px min-w-px p-0 relative rounded-[100000px] shrink-0"
      data-name="progress-bar"
    >
      <div className="bg-[#1ea863] h-1.5 opacity-20 rounded-[100000px] shrink-0 w-full" data-name="progress-base" />
      <div
        className="absolute bg-[#1ea863] bottom-0 left-0 right-[31.08%] rounded-[100000px] top-0"
        data-name="progress-current"
      />
    </div>
  );
}

function ProgressBase3() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full"
      data-name="progress-base"
    >
      <ProgressBar3 />
      <div className="-webkit-box css-8zh1cr font-['Udemy_Sans_Web:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2a2b3f] text-[0px] text-nowrap text-right tracking-[0.2004px]">
        <p className="adjustLetterSpacing block font-['Udemy_Sans_Web:Regular',_sans-serif] leading-[1.2] text-[12px] whitespace-pre">
          75%
        </p>
      </div>
    </div>
  );
}

function LicenseInfoContent3() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="License Info Content"
    >
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[23px] justify-center leading-[0] not-italic relative shrink-0 text-[#595c73] text-[14px] text-left w-full">
        <p className="block leading-[1.2]">52 of 80 used</p>
      </div>
      <ProgressBase3 />
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[23px] justify-center leading-[0] not-italic relative shrink-0 text-[#595c73] text-[14px] text-left w-full">
        <p className="block leading-[1.4]">28 remaining</p>
      </div>
    </div>
  );
}

function Frame68() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-4 items-end justify-start left-[47px] p-0 top-[352px] w-[271px]">
      <LicenseInfoContent3 />
    </div>
  );
}

function Group401() {
  return (
    <div className="absolute contents left-[31px] top-[296px]">
      <Group405 />
      <Frame68 />
    </div>
  );
}

export default function Group403() {
  return (
    <div className="relative size-full">
      <div className="absolute bg-[#ffffff] h-[485px] left-0 rounded-xl top-0 w-[1051px]">
        <div
          aria-hidden="true"
          className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none rounded-xl"
        />
      </div>
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[38px] justify-center leading-[0] left-5 not-italic text-[#6d28d2] text-[18px] text-left top-[43px] translate-y-[-50%] w-[246px]">
        <p className="block leading-[1.2]">Marketing</p>
      </div>
      <div className="absolute h-0 left-px top-[87px] w-[1050px]">
        <div
          className="absolute bottom-0 left-0 right-0 top-[-1px]"
          style={{ "--stroke-0": "rgba(209, 210, 224, 1)" } as React.CSSProperties}
        >
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            role="presentation"
            viewBox="0 0 1050 1"
          >
            <line id="Line 8" stroke="var(--stroke-0, #D1D2E0)" x2="1050" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Frame62 />
      <Frame65 />
      <Group401 />
    </div>
  );
}