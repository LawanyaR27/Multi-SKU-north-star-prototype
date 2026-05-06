import svgPaths from "./svg-4nzq3oda6o";

function Title() {
  return (
    <div
      className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0"
      data-name="title"
    >
      <div className="[grid-area:1_/_1] flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] justify-center ml-0 mt-[11px] not-italic relative text-[#2a2b3f] text-[18px] text-nowrap translate-y-[-50%]">
        <p className="block leading-[1.2] whitespace-pre">Invite new users</p>
      </div>
    </div>
  );
}

function TitleSpace() {
  return (
    <div
      className="basis-0 box-border content-stretch flex gap-6 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0"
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
      className="box-border content-stretch flex gap-1 items-center justify-center overflow-clip px-1 py-[14.5px] relative rounded shrink-0"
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
      className="basis-0 box-border content-stretch flex gap-2.5 grow h-full items-center justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="progress-base"
    >
      <ProgressBar />
    </div>
  );
}

function Progress() {
  return (
    <div
      className="absolute bottom-0 box-border content-stretch flex h-1 items-start justify-start left-0 p-0 right-0"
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
        <div className="box-border content-center flex flex-wrap gap-6 h-[76px] items-center justify-start px-6 py-0 relative w-full">
          <TitleSpace />
          <Button />
          <Progress />
        </div>
      </div>
    </div>
  );
}

function IconsizeMd() {
  return (
    <div className="absolute inset-1/4 overflow-clip" data-name="iconsize-md">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="person">
          <path d={svgPaths.p3b6e240} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Avatar() {
  return (
    <div className="relative rounded-[100px] shrink-0 size-12" data-name="avatar">
      <div className="absolute inset-0" data-name="background">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" role="presentation" viewBox="0 0 48 48">
          <circle
            cx="24"
            cy="24"
            fill="var(--fill-0, #16161D)"
            id="background"
            r="23.5"
            stroke="var(--stroke-0, #D1D2E0)"
          />
        </svg>
      </div>
      <IconsizeMd />
    </div>
  );
}

function TextInputBase() {
  return (
    <div className="bg-[#ffffff] max-h-12 relative rounded shrink-0 w-full" data-name="text-input-base">
      <div className="flex flex-row items-center max-h-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex gap-4 items-center justify-start max-h-inherit px-4 py-[9px] relative w-full">
          <div className="basis-0 font-['Udemy_Sans_Web:Regular',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#595c73] text-[16px]">
            <p className="block leading-[1.4]">Type user email</p>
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
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start max-w-[800px] min-w-[280px] p-0 relative shrink-0 w-[486px]"
      data-name="text-input"
    >
      <TextInputBase />
    </div>
  );
}

function Frame82() {
  return (
    <div className="box-border content-stretch flex gap-3.5 items-center justify-start p-0 relative shrink-0">
      <Avatar />
      <TextInput />
    </div>
  );
}

function IconsizeMd1() {
  return (
    <div className="absolute inset-1/4 overflow-clip" data-name="iconsize-md">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="person">
          <path d={svgPaths.p3b6e240} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Avatar1() {
  return (
    <div className="relative rounded-[100px] shrink-0 size-12" data-name="avatar">
      <div className="absolute inset-0" data-name="background">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" role="presentation" viewBox="0 0 48 48">
          <circle
            cx="24"
            cy="24"
            fill="var(--fill-0, #16161D)"
            id="background"
            r="23.5"
            stroke="var(--stroke-0, #D1D2E0)"
          />
        </svg>
      </div>
      <IconsizeMd1 />
    </div>
  );
}

function TextInputBase1() {
  return (
    <div className="bg-[#ffffff] max-h-12 relative rounded shrink-0 w-full" data-name="text-input-base">
      <div className="flex flex-row items-center max-h-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex gap-4 items-center justify-start max-h-inherit px-4 py-[9px] relative w-full">
          <div className="basis-0 font-['Udemy_Sans_Web:Regular',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#595c73] text-[16px]">
            <p className="block leading-[1.4]">Type user email</p>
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

function TextInput1() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start max-w-[800px] min-w-[280px] p-0 relative shrink-0 w-[486px]"
      data-name="text-input"
    >
      <TextInputBase1 />
    </div>
  );
}

function Frame83() {
  return (
    <div className="box-border content-stretch flex gap-3.5 items-center justify-start p-0 relative shrink-0 w-[407px]">
      <Avatar1 />
      <TextInput1 />
    </div>
  );
}

function Frame85() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame82 />
      {[...Array(2).keys()].map((_, i) => (
        <Frame83 key={i} />
      ))}
    </div>
  );
}

function Frame86() {
  return (
    <div className="box-border content-stretch flex flex-col gap-6 items-start justify-start p-0 relative shrink-0 w-[548px]">
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[#2a2b3f] text-[14px] w-full">
        <p className="block leading-[1.2]">Type the emails of people you want to invite to udemy</p>
      </div>
      <Frame85 />
    </div>
  );
}

function ExpandPlus() {
  return (
    <div className="relative shrink-0 size-4" data-name="expand-plus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="expand-plus">
          <path d={svgPaths.p2d1bf80} fill="var(--fill-0, #6D28D2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="relative rounded shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-end overflow-clip relative size-full">
        <div className="box-border content-stretch flex gap-1 items-center justify-end px-1 py-[11.5px] relative w-full">
          <ExpandPlus />
          <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#6d28d2] text-[14px] text-nowrap">
            <p className="[text-overflow:inherit] block leading-[1.2] overflow-inherit whitespace-pre">
              Add another user
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AddEmailAddress() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-4 h-[290px] items-start justify-center p-0 relative shrink-0 w-[552px]"
      data-name="Add email address"
    >
      <Frame86 />
      <Button1 />
    </div>
  );
}

function MainBody() {
  return (
    <div className="relative shrink-0 w-full" data-name="main-body">
      <div className="flex flex-col items-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-start px-6 py-2 relative w-full">
          <AddEmailAddress />
        </div>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div
      className="absolute bg-[#6d28d2] box-border content-stretch flex gap-1 items-center justify-center overflow-clip px-3 py-[14.5px] right-6 rounded top-1/2 translate-y-[-50%]"
      data-name="button"
    >
      <div className="font-['Udemy_Sans_Web:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#ffffff] text-[16px] text-nowrap">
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
      <Button2 />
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