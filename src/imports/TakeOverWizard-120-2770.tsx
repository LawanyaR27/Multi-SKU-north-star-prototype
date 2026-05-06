import svgPaths from "./svg-wevvco336r";
import imgAvatarSmNormal from "figma:asset/c3c7f1518ffb0ea5cc1e7ce5fa1b753070db57fb.png";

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
      className="box-border content-stretch flex flex-row gap-2 h-5 items-center justify-start p-0 relative shrink-0 w-full"
      data-name="label-group"
    >
      <div className="basis-0 flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#2a2b3f] text-[14px] text-left">
        <p className="block leading-[1.2]">Name</p>
      </div>
    </div>
  );
}

function TextInputBase() {
  return (
    <div className="bg-[#ffffff] max-h-12 relative rounded shrink-0 w-full" data-name="text-input-base">
      <div className="flex flex-row items-center max-h-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-row font-['Udemy_Sans_Web:Regular',_sans-serif] gap-4 items-center justify-start leading-[0] max-h-inherit not-italic px-4 py-[9px] relative text-[#595c73] text-[16px] text-left w-full">
          <div className="basis-0 grow min-h-px min-w-px relative shrink-0">
            <p className="block leading-[1.4]">Enter name</p>
          </div>
          <div className="relative shrink-0 w-[27px]">
            <p className="block leading-[1.4]">30</p>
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
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start max-w-[800px] min-w-[280px] p-0 relative shrink-0 w-[528px]"
      data-name="text-input"
    >
      <LabelGroup />
      <TextInputBase />
    </div>
  );
}

function LabelGroup1() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-5 items-center justify-start leading-[0] not-italic p-0 relative shrink-0 w-full"
      data-name="label-group"
    >
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] justify-center relative shrink-0 text-[#2a2b3f] text-[14px] text-left text-nowrap">
        <p className="block leading-[1.2] whitespace-pre">Select group admins to manage this pool</p>
      </div>
      <div className="basis-0 flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] grow justify-center min-h-px min-w-px relative shrink-0 text-[#595c73] text-[12px] text-right">
        <p className="block leading-[1.4]">Optional</p>
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <div className="relative rounded-[100px] shrink-0 size-[34px]" data-name="avatar">
      <div
        className="absolute bg-center bg-cover bg-no-repeat inset-0 rounded-[100px]"
        data-name="avatar--sm/normal"
        style={{ backgroundImage: `url('${imgAvatarSmNormal}')` }}
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#e9eaf2] border-solid inset-0 pointer-events-none rounded-[100px]"
        />
      </div>
    </div>
  );
}

function Close1() {
  return (
    <div className="relative shrink-0 size-4" data-name="close">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="close">
          <path d={svgPaths.p34548240} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function InputPill01() {
  return (
    <div
      className="bg-[#e9eaf2] box-border content-stretch flex flex-row gap-1 items-center justify-start pl-0 pr-2.5 py-0 relative rounded-[60px] shrink-0"
      data-name="input-pill-01"
    >
      <Avatar />
      <div className="font-['Udemy_Sans_Web:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2a2b3f] text-[12px] text-nowrap text-right tracking-[0.2004px]">
        <p className="adjustLetterSpacing block leading-[1.2] whitespace-pre">Username 1</p>
      </div>
      <Close1 />
    </div>
  );
}

function Avatar1() {
  return (
    <div className="relative rounded-[100px] shrink-0 size-[34px]" data-name="avatar">
      <div
        className="absolute bg-center bg-cover bg-no-repeat inset-0 rounded-[100px]"
        data-name="avatar--sm/normal"
        style={{ backgroundImage: `url('${imgAvatarSmNormal}')` }}
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#e9eaf2] border-solid inset-0 pointer-events-none rounded-[100px]"
        />
      </div>
    </div>
  );
}

function Close2() {
  return (
    <div className="relative shrink-0 size-4" data-name="close">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="close">
          <path d={svgPaths.p34548240} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function InputPill02() {
  return (
    <div
      className="bg-[#e9eaf2] box-border content-stretch flex flex-row gap-1 items-center justify-start pl-0 pr-2.5 py-0 relative rounded-[60px] shrink-0"
      data-name="input-pill-02"
    >
      <Avatar1 />
      <div className="font-['Udemy_Sans_Web:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2a2b3f] text-[12px] text-nowrap text-right tracking-[0.2004px]">
        <p className="adjustLetterSpacing block leading-[1.2] whitespace-pre">Username 1</p>
      </div>
      <Close2 />
    </div>
  );
}

function Avatar2() {
  return (
    <div className="relative rounded-[100px] shrink-0 size-[34px]" data-name="avatar">
      <div
        className="absolute bg-center bg-cover bg-no-repeat inset-0 rounded-[100px]"
        data-name="avatar--sm/normal"
        style={{ backgroundImage: `url('${imgAvatarSmNormal}')` }}
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#e9eaf2] border-solid inset-0 pointer-events-none rounded-[100px]"
        />
      </div>
    </div>
  );
}

function Close3() {
  return (
    <div className="relative shrink-0 size-4" data-name="close">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="close">
          <path d={svgPaths.p34548240} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function InputPill03() {
  return (
    <div
      className="bg-[#e9eaf2] box-border content-stretch flex flex-row gap-1 items-center justify-start pl-0 pr-2.5 py-0 relative rounded-[60px] shrink-0"
      data-name="input-pill-03"
    >
      <Avatar2 />
      <div className="font-['Udemy_Sans_Web:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2a2b3f] text-[12px] text-nowrap text-right tracking-[0.2004px]">
        <p className="adjustLetterSpacing block leading-[1.2] whitespace-pre">Username 1</p>
      </div>
      <Close3 />
    </div>
  );
}

function Group1Frame() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-center flex gap-1.5 items-center justify-start p-0 relative shrink-0 w-full"
      data-name="group-1-frame"
    >
      <InputPill01 />
      <InputPill02 />
      <InputPill03 />
    </div>
  );
}

function Group1Container() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="group-1-container"
    >
      <Group1Frame />
    </div>
  );
}

function ItemChipGroups() {
  return (
    <div className="relative shrink-0 w-full" data-name="item-chip-groups">
      <div className="overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start pb-[5px] pt-4 px-4 relative w-full">
          <Group1Container />
        </div>
      </div>
    </div>
  );
}

function InputField() {
  return (
    <div className="max-h-12 relative shrink-0 w-full" data-name="input-field">
      <div className="flex flex-row items-center max-h-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-row gap-4 items-center justify-start max-h-inherit px-4 py-[9px] relative w-full">
          <div className="font-['Udemy_Sans_Web:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#595c73] text-[16px] text-left w-[568px]">
            <p className="block leading-[1.4]">Enter name or email</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MultiSelectBase() {
  return (
    <div
      className="bg-[#ffffff] max-h-[230px] max-w-[800px] min-w-[280px] relative rounded shrink-0 w-full"
      data-name="multi-select-base"
    >
      <div className="box-border content-stretch flex flex-col items-center justify-end max-h-inherit max-w-inherit min-w-inherit overflow-clip p-0 relative w-full">
        <ItemChipGroups />
        <InputField />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#9194ac] border-solid inset-[-0.5px] pointer-events-none rounded-[4.5px]"
      />
    </div>
  );
}

function MultiSelect() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start max-w-[800px] min-w-[280px] p-0 relative shrink-0 w-[528px]"
      data-name="multi-select"
    >
      <LabelGroup1 />
      <MultiSelectBase />
      <div
        className="font-['Udemy_Sans_Web:Regular',_sans-serif] leading-[0] min-w-full not-italic relative shrink-0 text-[#595c73] text-[12px] text-left"
        style={{ width: "min-content" }}
      >
        <p className="block leading-[1.4]">
          Pool managers will have permissions to invite new users directly to this pool. Note that a group admin can
          only manage one pool
        </p>
      </div>
    </div>
  );
}

function Step1Of3() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-6 h-[290px] items-center justify-center p-0 relative shrink-0 w-[552px]"
      data-name="Step 1 of 3"
    >
      <TextInput />
      <MultiSelect />
    </div>
  );
}

function MainBody() {
  return (
    <div className="relative shrink-0 w-full" data-name="main-body">
      <div className="flex flex-col items-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-start px-6 py-2 relative w-full">
          <Step1Of3 />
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