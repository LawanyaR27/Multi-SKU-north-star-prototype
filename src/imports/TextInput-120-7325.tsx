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

export default function TextInput() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative size-full"
      data-name="text-input"
    >
      <LabelGroup />
      <TextInputBase />
    </div>
  );
}