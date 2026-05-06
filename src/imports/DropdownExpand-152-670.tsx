import svgPaths from "./svg-6yw8tkgylx";

function Next() {
  return (
    <div className="relative shrink-0 size-4" data-name="next">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="next">
          <path d={svgPaths.p1a84c580} fill="var(--fill-0, #6D28D2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <button
      className="bg-[#f2efff] box-border content-stretch cursor-pointer flex gap-1 items-center justify-center overflow-clip px-2 py-[5.5px] relative rounded shrink-0"
      data-name="button"
    >
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#6d28d2] text-[14px] text-nowrap">
        <p className="[text-overflow:inherit] block leading-[1.2] overflow-inherit whitespace-pre">Enteprise</p>
      </div>
      <Next />
    </button>
  );
}

export default function DropdownExpand() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-[7px] items-start justify-start p-0 relative size-full"
      data-name="Dropdown_expand"
    >
      <Button />
    </div>
  );
}