import svgPaths from "./svg-05tpqsbirt";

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

export default function IconOnlyButton() {
  return (
    <div className="bg-[#ffffff] relative rounded size-full" data-name="icon-only-button">
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center overflow-clip p-[10px] relative size-full">
          <More />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#9194ac] border-solid inset-0 pointer-events-none rounded"
      />
    </div>
  );
}