import svgPaths from "./svg-ixk89zgabm";

function ViewUserAdoptionIcon() {
  return (
    <div className="relative shrink-0 size-4" data-name="View user adoption icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="View user adoption icon">
          <path d={svgPaths.p1a9ba100} fill="var(--fill-0, #6D28D2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

export default function Button() {
  return (
    <div className="relative rounded size-full" data-name="button">
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center overflow-clip px-3 py-[8.5px] relative size-full">
          <ViewUserAdoptionIcon />
          <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#6d28d2] text-[14px] text-left text-nowrap">
            <p className="[text-overflow:inherit] block leading-[1.2] overflow-inherit whitespace-pre">
              Import org chart
            </p>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#6d28d2] border-solid inset-0 pointer-events-none rounded"
      />
    </div>
  );
}