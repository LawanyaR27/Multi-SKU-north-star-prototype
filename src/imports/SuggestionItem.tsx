import imgAvatarSmNormal from "figma:asset/c3c7f1518ffb0ea5cc1e7ce5fa1b753070db57fb.png";

function Avatar() {
  return (
    <div className="relative rounded-[100px] shrink-0 size-8" data-name="avatar">
      <div
        className="absolute bg-center bg-cover bg-no-repeat inset-0 rounded-[100px]"
        data-name="avatar--sm/normal"
        style={{ backgroundImage: `url('${imgAvatarSmNormal}')` }}
      >
        <div
          aria-hidden="true"
          className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none rounded-[100px]"
        />
      </div>
    </div>
  );
}

function MetaData() {
  return (
    <div
      className="basis-0 grid-cols-[max-content] grid-rows-[max-content] grow inline-grid leading-[0] min-h-px min-w-px not-italic place-items-start relative shrink-0"
      data-name="meta-data"
    >
      <div className="[grid-area:1_/_1] font-['Udemy_Sans_Web:Regular',_sans-serif] ml-0 mt-[17px] relative text-[#595c73] text-[12px] w-[392px]">
        <p className="block leading-[1.4]">john.doe@udemy.com</p>
      </div>
      <div className="[grid-area:1_/_1] font-['Udemy_Sans_Web:Bold',_sans-serif] ml-0 mt-0 relative text-[#2a2b3f] text-[14px] w-[392px]">
        <p className="block leading-[1.2]">Fred Wesley</p>
      </div>
    </div>
  );
}

function FeatureRibbon() {
  return (
    <div
      className="bg-[#892de1] box-border content-stretch flex gap-1 items-center justify-center px-2 py-1 relative rounded shrink-0"
      data-name="feature-ribbon"
    >
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-nowrap tracking-[0.2004px]">
        <p className="adjustLetterSpacing block leading-[1.2] whitespace-pre">Enterprise</p>
      </div>
    </div>
  );
}

function FeatureRibbon1() {
  return (
    <div
      className="box-border content-stretch flex items-start justify-start p-0 relative shrink-0"
      data-name="feature-ribbon"
    >
      <FeatureRibbon />
    </div>
  );
}

function Frame4() {
  return (
    <div className="basis-0 box-border content-stretch flex gap-2 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
      <MetaData />
      <FeatureRibbon1 />
    </div>
  );
}

function Container() {
  return (
    <div
      className="basis-0 box-border content-stretch flex gap-3 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="container"
    >
      <Avatar />
      <Frame4 />
    </div>
  );
}

export default function SuggestionItem() {
  return (
    <div className="bg-[#ffffff] relative size-full" data-name="suggestion-item">
      <div className="flex flex-row items-center max-w-inherit relative size-full">
        <div className="box-border content-stretch flex gap-4 items-center justify-start max-w-inherit px-4 py-2.5 relative size-full">
          <Container />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none" />
    </div>
  );
}