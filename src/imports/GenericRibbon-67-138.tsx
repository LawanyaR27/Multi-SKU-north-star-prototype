import svgPaths from "./svg-pvm00e961j";

function TrendingFlame() {
  return (
    <div className="relative shrink-0 size-4" data-name="trending-flame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="trending-flame">
          <path d={svgPaths.p35cd7930} fill="var(--fill-0, #123825)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

export default function GenericRibbon() {
  return (
    <div className="bg-[#bbe7d3] relative rounded size-full" data-name="generic-ribbon">
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center p-[8px] relative size-full">
          <TrendingFlame />
          <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#123825] text-[14px] text-left text-nowrap">
            <p className="block leading-[1.2] whitespace-pre">Top pick</p>
          </div>
        </div>
      </div>
    </div>
  );
}