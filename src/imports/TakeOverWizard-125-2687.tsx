import svgPaths from "./svg-zhqoij2n3f";

function Title() {
  return (
    <div
      className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0"
      data-name="title"
    >
      <div className="[grid-area:1_/_1] flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] justify-center ml-0 mt-[12.5px] not-italic relative text-[#2a2b3f] text-[18px] text-left text-nowrap translate-y-[-50%]">
        <p className="block leading-[1.4] whitespace-pre">Create a license pool</p>
      </div>
    </div>
  );
}

function TitleSpace() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-row gap-6 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="title-space"
    >
      <Title />
    </div>
  );
}

function Close() {
  return (
    <div className="relative shrink-0 size-5" data-name="close">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="close">
          <path d={svgPaths.p9642f00} fill="var(--fill-0, #6D28D2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-center overflow-clip px-1 py-[14.5px] relative rounded shrink-0"
      data-name="button"
    >
      <Close />
    </div>
  );
}

function ProgressBar() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-start justify-start min-h-px min-w-px p-0 relative rounded-[100000px] shrink-0"
      data-name="progress-bar"
    >
      <div
        className="basis-0 bg-[#6d28d2] grow min-h-px min-w-px opacity-20 shrink-0 w-full"
        data-name="progress-base"
      />
      <div
        className="absolute bg-[#6d28d2] bottom-0 left-0 right-[31.08%] rounded-br-[100000px] rounded-tr-[100000px] top-0"
        data-name="progress-current"
      />
    </div>
  );
}

function ProgressBase() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-row gap-2.5 grow h-full items-center justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="progress-base"
    >
      <ProgressBar />
    </div>
  );
}

function Progress() {
  return (
    <div
      className="absolute bottom-0 box-border content-stretch flex flex-row h-1 items-start justify-start left-0 p-0 right-0"
      data-name="progress"
    >
      <ProgressBase />
    </div>
  );
}

function HeaderMinimal() {
  return (
    <div
      className="bg-[#ffffff] h-[76px] relative shadow-[0px_2px_4px_0px_rgba(6,17,118,0.08),0px_4px_12px_0px_rgba(6,17,118,0.08)] shrink-0 w-full"
      data-name="header-minimal"
    >
      <div className="flex flex-row items-center relative size-full">
        <div className="[flex-flow:wrap] box-border content-center flex gap-6 h-[76px] items-center justify-start px-6 py-0 relative w-full">
          <TitleSpace />
          <Button />
          <Progress />
        </div>
      </div>
    </div>
  );
}

function LabelGroup() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-5 items-center justify-start leading-[0] not-italic p-0 relative shrink-0 w-full"
      data-name="label-group"
    >
      <div className="basis-0 flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] grow justify-center min-h-px min-w-px relative shrink-0 text-[#2a2b3f] text-[14px] text-left">
        <p className="block leading-[1.2]">Search users or group</p>
      </div>
      <div className="basis-0 flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] grow justify-center min-h-px min-w-px relative shrink-0 text-[#595c73] text-[12px] text-right">
        <p className="block leading-[1.4]">Optional</p>
      </div>
    </div>
  );
}

function TextInputBase() {
  return (
    <div className="bg-[#ffffff] max-h-12 relative rounded shrink-0 w-full" data-name="text-input-base">
      <div className="flex flex-row items-center max-h-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-row gap-4 items-center justify-start max-h-inherit px-4 py-[9px] relative w-full">
          <div className="basis-0 font-['Udemy_Sans_Web:Regular',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#595c73] text-[16px] text-left">
            <p className="block leading-[1.4]">Enter name or email or group</p>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#9194ac] border-solid inset-[-0.5px] pointer-events-none rounded-[4.5px]"
      />
    </div>
  );
}

function TextInput() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start max-w-[800px] min-w-[280px] p-0 relative shrink-0 w-full"
      data-name="text-input"
    >
      <LabelGroup />
      <TextInputBase />
    </div>
  );
}

function Frame74() {
  return (
    <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start p-0 relative shrink-0 w-[528px]">
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19px] justify-center leading-[0] not-italic relative shrink-0 text-[#2a2b3f] text-[16px] text-left w-full">
        <p className="block leading-[1.2]">Move or Add users to this license pool</p>
      </div>
      <TextInput />
    </div>
  );
}

function Frame69() {
  return (
    <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-left w-[178px]">
      <div className="font-['Udemy_Sans_Web:Bold',_sans-serif] h-[21px] relative shrink-0 text-[#2a2b3f] text-[16px] w-full">
        <p className="block leading-[1.2]">Enterprise</p>
      </div>
      <div className="font-['Udemy_Sans_Web:Regular',_sans-serif] h-[21px] relative shrink-0 text-[#595c73] text-[12px] w-full">
        <p className="block leading-[1.4]">1,000 available in default pool</p>
      </div>
    </div>
  );
}

function QuantityInput() {
  return (
    <div
      className="[grid-area:1_/_1] box-border content-stretch flex flex-row gap-[34px] items-center justify-start ml-[9px] mt-1.5 p-0 relative"
      data-name="Quantity Input"
    >
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#000000] text-[16px] text-center w-[105px]">
        <p className="block leading-[1.4]">3</p>
      </div>
    </div>
  );
}

function Group394() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div
        className="[grid-area:1_/_1] bg-[#ffffff] h-[33px] ml-0 mt-0 relative rounded w-[129px]"
        data-name="Quantity Input Background"
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#9194ac] border-solid inset-0 pointer-events-none rounded"
        />
      </div>
      <QuantityInput />
    </div>
  );
}

function Frame70() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start leading-[0] p-0 relative shrink-0">
      <Group394 />
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[21px] justify-center not-italic relative shrink-0 text-[#595c73] text-[12px] text-left w-[54px]">
        <p className="block leading-[1.4]">licenses</p>
      </div>
    </div>
  );
}

function Frame71() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-row gap-[105px] items-center justify-start ml-4 mt-4 p-0 relative">
      <Frame69 />
      <Frame70 />
    </div>
  );
}

function Group404() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] bg-[#ffffff] h-[75px] ml-0 mt-0 opacity-[1000] relative rounded-lg w-[538px]">
        <div
          aria-hidden="true"
          className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none rounded-lg"
        />
      </div>
      <Frame71 />
    </div>
  );
}

function Frame75() {
  return (
    <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-left w-[178px]">
      <div className="font-['Udemy_Sans_Web:Bold',_sans-serif] h-[21px] relative shrink-0 text-[#2a2b3f] text-[16px] w-full">
        <p className="block leading-[1.2]">Enterprise Pro</p>
      </div>
      <div className="font-['Udemy_Sans_Web:Regular',_sans-serif] h-[21px] relative shrink-0 text-[#595c73] text-[12px] w-full">
        <p className="block leading-[1.4]">1,000 available in default pool</p>
      </div>
    </div>
  );
}

function QuantityInput1() {
  return (
    <div
      className="[grid-area:1_/_1] box-border content-stretch flex flex-row gap-[34px] items-center justify-start ml-[9px] mt-1.5 p-0 relative"
      data-name="Quantity Input"
    >
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#000000] text-[16px] text-center w-[105px]">
        <p className="block leading-[1.4]">3</p>
      </div>
    </div>
  );
}

function Group395() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div
        className="[grid-area:1_/_1] bg-[#ffffff] h-[33px] ml-0 mt-0 relative rounded w-[129px]"
        data-name="Quantity Input Background"
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#9194ac] border-solid inset-0 pointer-events-none rounded"
        />
      </div>
      <QuantityInput1 />
    </div>
  );
}

function Frame76() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start leading-[0] p-0 relative shrink-0">
      <Group395 />
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[21px] justify-center not-italic relative shrink-0 text-[#595c73] text-[12px] text-left w-[54px]">
        <p className="block leading-[1.4]">licenses</p>
      </div>
    </div>
  );
}

function Frame77() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-row gap-[105px] items-center justify-start ml-4 mt-4 p-0 relative">
      <Frame75 />
      <Frame76 />
    </div>
  );
}

function Group405() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] bg-[#ffffff] h-[75px] ml-0 mt-0 opacity-[1000] relative rounded-lg w-[538px]">
        <div
          aria-hidden="true"
          className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none rounded-lg"
        />
      </div>
      <Frame77 />
    </div>
  );
}

function Frame78() {
  return (
    <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-left w-[178px]">
      <div className="font-['Udemy_Sans_Web:Bold',_sans-serif] h-[21px] relative shrink-0 text-[#2a2b3f] text-[16px] w-full">
        <p className="block leading-[1.2]">AI Readiness</p>
      </div>
      <div className="font-['Udemy_Sans_Web:Regular',_sans-serif] h-[21px] relative shrink-0 text-[#595c73] text-[12px] w-full">
        <p className="block leading-[1.4]">1,000 available in default pool</p>
      </div>
    </div>
  );
}

function QuantityInput2() {
  return (
    <div
      className="[grid-area:1_/_1] box-border content-stretch flex flex-row gap-[34px] items-center justify-start ml-[9px] mt-1.5 p-0 relative"
      data-name="Quantity Input"
    >
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#000000] text-[16px] text-center w-[105px]">
        <p className="block leading-[1.4]">3</p>
      </div>
    </div>
  );
}

function Group396() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div
        className="[grid-area:1_/_1] bg-[#ffffff] h-[33px] ml-0 mt-0 relative rounded w-[129px]"
        data-name="Quantity Input Background"
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#9194ac] border-solid inset-0 pointer-events-none rounded"
        />
      </div>
      <QuantityInput2 />
    </div>
  );
}

function Frame79() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start leading-[0] p-0 relative shrink-0">
      <Group396 />
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[21px] justify-center not-italic relative shrink-0 text-[#595c73] text-[12px] text-left w-[54px]">
        <p className="block leading-[1.4]">licenses</p>
      </div>
    </div>
  );
}

function Frame80() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-row gap-[105px] items-center justify-start ml-4 mt-4 p-0 relative">
      <Frame78 />
      <Frame79 />
    </div>
  );
}

function Group406() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] bg-[#ffffff] h-[75px] ml-0 mt-0 opacity-[1000] relative rounded-lg w-[538px]">
        <div
          aria-hidden="true"
          className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none rounded-lg"
        />
      </div>
      <Frame80 />
    </div>
  );
}

function Frame81() {
  return (
    <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-left w-[178px]">
      <div className="font-['Udemy_Sans_Web:Bold',_sans-serif] h-[21px] relative shrink-0 text-[#2a2b3f] text-[16px] w-full">
        <p className="block leading-[1.2]">AI Growth</p>
      </div>
      <div className="font-['Udemy_Sans_Web:Regular',_sans-serif] h-[21px] relative shrink-0 text-[#595c73] text-[12px] w-full">
        <p className="block leading-[1.4]">1,000 available in default pool</p>
      </div>
    </div>
  );
}

function QuantityInput3() {
  return (
    <div
      className="[grid-area:1_/_1] box-border content-stretch flex flex-row gap-[34px] items-center justify-start ml-[9px] mt-1.5 p-0 relative"
      data-name="Quantity Input"
    >
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#000000] text-[16px] text-center w-[105px]">
        <p className="block leading-[1.4]">3</p>
      </div>
    </div>
  );
}

function Group397() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div
        className="[grid-area:1_/_1] bg-[#ffffff] h-[33px] ml-0 mt-0 relative rounded w-[129px]"
        data-name="Quantity Input Background"
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#9194ac] border-solid inset-0 pointer-events-none rounded"
        />
      </div>
      <QuantityInput3 />
    </div>
  );
}

function Frame82() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start leading-[0] p-0 relative shrink-0">
      <Group397 />
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[21px] justify-center not-italic relative shrink-0 text-[#595c73] text-[12px] text-left w-[54px]">
        <p className="block leading-[1.4]">licenses</p>
      </div>
    </div>
  );
}

function Frame83() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-row gap-[105px] items-center justify-start ml-4 mt-4 p-0 relative">
      <Frame81 />
      <Frame82 />
    </div>
  );
}

function Group407() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] bg-[#ffffff] h-[75px] ml-0 mt-0 opacity-[1000] relative rounded-lg w-[538px]">
        <div
          aria-hidden="true"
          className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none rounded-lg"
        />
      </div>
      <Frame83 />
    </div>
  );
}

function Frame72() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start leading-[0] p-0 relative shrink-0 w-full">
      <Group404 />
      <Group405 />
      <Group406 />
      <Group407 />
    </div>
  );
}

function Frame73() {
  return (
    <div className="box-border content-stretch flex flex-col gap-4 h-[360px] items-start justify-start p-0 relative shrink-0 w-full">
      <div className="basis-0 flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#2a2b3f] text-[16px] text-left w-full">
        <p className="block leading-[1.2]">Allocate licenses for this pool</p>
      </div>
      <Frame72 />
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-8" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="icon">
          <path d={svgPaths.p1f9eb080} fill="var(--fill-0, #C4710D)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function LabelPadding() {
  return (
    <div className="relative shrink-0 w-full" data-name="label+padding">
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row items-center justify-center pl-0 pr-8 py-0 relative w-full">
          <div className="basis-0 font-['Udemy_Sans_Web:Regular',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#2a2b3f] text-[14px] text-left">
            <p className="block leading-[1.4]">
              Licenses will be moved from the default license pool to this new pool.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col gap-2 grow items-start justify-end min-h-px min-w-px p-0 relative shrink-0"
      data-name="container"
    >
      <LabelPadding />
    </div>
  );
}

function BannerWarning() {
  return (
    <div
      className="bg-[#fff6e5] box-border content-stretch flex flex-row gap-4 items-start justify-start overflow-clip p-[16px] relative rounded-2xl shrink-0 w-[538px]"
      data-name="banner-warning"
    >
      <Icon />
      <Container />
    </div>
  );
}

function Step2Of3() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-6 items-center justify-center p-0 relative shrink-0"
      data-name="Step 2 of 3"
    >
      <Frame74 />
      <Frame73 />
      <BannerWarning />
    </div>
  );
}

function MainBody() {
  return (
    <div className="relative shrink-0 w-full" data-name="main-body">
      <div className="flex flex-col items-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-start p-[24px] relative w-full">
          <Step2Of3 />
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div
      className="absolute bg-[#6d28d2] box-border content-stretch flex flex-row gap-1 items-center justify-center overflow-clip px-3 py-[14.5px] right-6 rounded top-1/2 translate-y-[-50%]"
      data-name="button"
    >
      <div className="font-['Udemy_Sans_Web:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#ffffff] text-[16px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[1.2] overflow-inherit whitespace-pre">Next</p>
      </div>
    </div>
  );
}

function BottomPanel() {
  return (
    <div className="h-[72px] relative shrink-0 w-[600px]" data-name="bottom-panel">
      <div
        className="absolute bg-[#ffffff] inset-0 shadow-[0px_-2px_4px_0px_rgba(6,17,118,0.08),0px_-4px_12px_0px_rgba(6,17,118,0.08)]"
        data-name="background"
      />
      <Button1 />
    </div>
  );
}

export default function TakeOverWizard() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-col items-center justify-start overflow-clip p-0 relative rounded-2xl size-full"
      data-name="take-over-wizard"
    >
      <HeaderMinimal />
      <MainBody />
      <BottomPanel />
    </div>
  );
}