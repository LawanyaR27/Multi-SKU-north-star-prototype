import svgPaths from "./svg-kjd7pfva4e";

function Frame1321319295Helper({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-row items-center min-h-[inherit] size-full">
      <div className="content-stretch flex gap-[4px] h-full items-center min-h-[inherit] px-[12px] py-[6px] relative">{children}</div>
    </div>
  );
}

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-[#e9eaf2] relative rounded-[4px] shrink-0">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[4px] relative">
          <div className="flex flex-col font-['Udemy_Sans_Web:bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#33364a] text-[0px] tracking-[0.2004px] whitespace-nowrap">
            <p className="text-[12px]">{children}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
type LicenseTypesGenericRibbonTextProps = {
  text: string;
};

function LicenseTypesGenericRibbonText({ text }: LicenseTypesGenericRibbonTextProps) {
  return (
    <Wrapper>
      <span className="font-['Udemy_Sans_Web:Regular',sans-serif] leading-[1.4] not-italic">{text}</span>
      <span className="leading-[1.2]">{` 10 left`}</span>
    </Wrapper>
  );
}
type SeparatorProps = {
  className?: string;
  date?: string;
  label?: string;
  type?: "default" | "time-separator";
};

function Separator({ className, date = "Friday, Nov 18", label = "Or choose a different option", type = "default" }: SeparatorProps) {
  const isDefault = type === "default";
  const isTimeSeparator = type === "time-separator";
  return (
    <div className={className || "relative w-[497px]"}>
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center py-[4px] relative w-full">
          <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative" data-name="Vector">
            <div className="absolute inset-[-0.75px_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={isTimeSeparator ? "0 0 199.5 1.5" : "0 0 165.5 1.5"}>
                <path d={isTimeSeparator ? "M0 0.75H199.5" : "M0 0.75H165.5"} id="Vector" stroke="var(--stroke-0, #D1D2E0)" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
          {isDefault && (
            <>
              <p className="font-['Udemy_Sans_Web:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#595c73] text-[12px] text-center whitespace-nowrap">{label}</p>
              <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative" data-name="Vector">
                <div className="absolute inset-[-0.75px_0]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 165.5 1.5">
                    <path d="M0 0.75H165.5" id="Vector" stroke="var(--stroke-0, #D1D2E0)" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            </>
          )}
          {isTimeSeparator && (
            <>
              <p className="font-['Udemy_Sans_Web:bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#595c73] text-[12px] text-center tracking-[0.2004px] whitespace-nowrap">{date}</p>
              <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative" data-name="Vector">
                <div className="absolute inset-[-0.75px_0]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 199.5 1.5">
                    <path d="M0 0.75H199.5" id="Vector" stroke="var(--stroke-0, #D1D2E0)" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CompanyA() {
  return (
    <div className="bg-white border-[#d1d2e0] border-[0.556px] border-solid relative rounded-[16px] size-full" data-name="Company A">
      <div className="absolute content-stretch flex flex-col gap-[34px] items-start left-[15.44px] top-[19.44px] w-[231.439px]">
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="License Info">
          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="License Summary">
            <p className="font-['Udemy_Sans_Web:light',sans-serif] leading-[1.6] min-w-full not-italic relative shrink-0 text-[#717182] text-[14px] w-[min-content]">License Summary</p>
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0">
                <div className="content-stretch flex gap-[4px] items-end relative shrink-0 w-[214.896px]" data-name="License Count">
                  <p className="font-['Udemy_Sans_Web:medium',sans-serif] leading-[1.1] not-italic relative shrink-0 text-[#2a2b3f] text-[32px] whitespace-nowrap">2,390</p>
                  <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px pb-[2px] relative" data-name="Paragraph">
                    <p className="font-['Udemy_Sans_Web:light',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#595c73] text-[14px] w-[86px]">/ 3000 seats</p>
                  </div>
                </div>
                <p className="font-['Udemy_Sans_Web:Regular',sans-serif] leading-[1.1] not-italic overflow-hidden relative shrink-0 text-[#595c73] text-[10px] text-ellipsis text-right whitespace-nowrap">Available : 610</p>
              </div>
              <div className="h-[14px] relative shrink-0 w-[231px]" data-name="Progress">
                <div className="content-stretch flex items-start relative size-full">
                  <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="ProgressBase">
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex gap-[10px] items-center relative w-full">
                        <div className="content-stretch flex flex-[1_0_0] flex-col h-[6px] items-start min-h-px min-w-px relative rounded-[100000px]" data-name="ProgressBar">
                          <div className="bg-[#1ea863] h-[6px] opacity-20 rounded-[100000px] shrink-0 w-full" data-name="ProgressBase" />
                          <div className="absolute bg-[#1ea863] inset-[0_26.08%_0_0] rounded-[100000px]" data-name="ProgressCurrent" />
                        </div>
                        <p className="font-['Udemy_Sans_Web:Regular',sans-serif] leading-[0] not-italic overflow-hidden relative shrink-0 text-[#206241] text-[10px] text-ellipsis text-right whitespace-nowrap">
                          <span className="leading-[1.1]">80</span>
                          <span className="leading-[1.1]">% ut</span>
                          <span className="leading-[1.1]">i</span>
                          <span className="leading-[1.1]">lized</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Separator className="relative shrink-0 w-[231px]" label="Base licenses usage" />
            <div className="content-start flex flex-wrap gap-[4px] items-start relative shrink-0 w-full" data-name="License types">
              <Wrapper>
                <span className="font-['Udemy_Sans_Web:Regular',sans-serif] leading-[1.4] not-italic">Enterprise</span>
                <span className="leading-[1.2]">{` 50 left`}</span>
              </Wrapper>
              <LicenseTypesGenericRibbonText text="AI Growth" />
              <LicenseTypesGenericRibbonText text="AI Readiness" />
            </div>
            <Separator className="relative shrink-0 w-[231px]" label="Add on usage" />
          </div>
          <div className="content-start flex flex-wrap gap-[4px] items-start relative shrink-0 w-[230px]">
            <div className="bg-[#ffeceb] h-[28px] min-h-[28px] relative rounded-[100px] shrink-0" data-name="Chip">
              <div aria-hidden="true" className="absolute border border-[#d51c0f] border-solid inset-0 pointer-events-none rounded-[100px]" />
              <Frame1321319295Helper>
                <div className="relative shrink-0 size-[16px]" data-name="icon">
                  <div className="absolute inset-[15.42%_10.52%]" data-name="Vector">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.6342 11.064">
                      <path d={svgPaths.p1d2f8df0} fill="var(--fill-0, #D51C0F)" id="Vector" />
                    </svg>
                  </div>
                </div>
                <div className="flex flex-col font-['Udemy_Sans_Web:bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#d51c0f] text-[12px] text-center tracking-[0.2004px] whitespace-nowrap">
                  <p className="leading-[1.2]">Roleplay (Enhanced) : 510/500</p>
                </div>
              </Frame1321319295Helper>
            </div>
            <div className="h-[28px] min-h-[28px] relative rounded-[100px] shrink-0" data-name="Chip">
              <div aria-hidden="true" className="absolute border border-[#9194ac] border-solid inset-0 pointer-events-none rounded-[100px]" />
              <Frame1321319295Helper>
                <div className="flex flex-col font-['Udemy_Sans_Web:bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2a2b3f] text-[12px] text-center tracking-[0.2004px] whitespace-nowrap">
                  <p className="leading-[1.2]">AI Connectors : 100/750</p>
                </div>
              </Frame1321319295Helper>
            </div>
          </div>
        </div>
        <div className="min-w-[80px] relative rounded-[4px] shrink-0 w-full" data-name="Button">
          <div className="flex flex-row items-center justify-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[4px] items-center justify-center min-w-[inherit] px-[12px] py-[11.5px] relative w-full">
              <div className="flex flex-col font-['Udemy_Sans_Web:bold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#6d28d2] text-[14px] text-ellipsis whitespace-nowrap">
                <p className="leading-[1.2] overflow-hidden">Manage licenses</p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-name="arrow-right">
                <div className="absolute inset-[20.03%_19.54%]" data-name="Vector">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.74867 9.58923">
                    <path d={svgPaths.p279fc400} fill="var(--fill-0, #6D28D2)" id="Vector" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[#6d28d2] border-solid inset-0 pointer-events-none rounded-[4px]" />
        </div>
      </div>
    </div>
  );
}