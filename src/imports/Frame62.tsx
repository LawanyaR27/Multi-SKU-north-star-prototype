import svgPaths from "./svg-ql6la53ifm";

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

function IconOnlyButton() {
  return (
    <div className="bg-[#ffffff] relative rounded shrink-0" data-name="icon-only-button">
      <div className="box-border content-stretch flex gap-1 items-center justify-center overflow-clip p-[10px] relative">
        <More />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#9194ac] border-solid inset-0 pointer-events-none rounded"
      />
    </div>
  );
}

export default function Frame62() {
  return (
    <div className="box-border content-stretch flex gap-[11px] items-center justify-start p-0 relative size-full">
      <IconOnlyButton />
    </div>
  );
}