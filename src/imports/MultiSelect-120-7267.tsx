import svgPaths from "./svg-5gzxpjlq8p";
import imgAvatarSmNormal from "figma:asset/c3c7f1518ffb0ea5cc1e7ce5fa1b753070db57fb.png";

function LabelGroup() {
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

function Close() {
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
      <Close />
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
      <Close1 />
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
      <Close2 />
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

export default function MultiSelect() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative size-full"
      data-name="multi-select"
    >
      <LabelGroup />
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