import clsx from "clsx";
import svgPaths from "./svg-csw6qvs1zj";
type LicenseCardWithAddOnsProps = {
  additionalClassNames?: string;
};

function LicenseCardWithAddOns({ children, additionalClassNames = "" }: React.PropsWithChildren<LicenseCardWithAddOnsProps>) {
  return (
    <div className={clsx("bg-white relative rounded-[5.638px] shrink-0 w-full", additionalClassNames)}>
      <div aria-hidden="true" className="absolute border-[#d1d2e0] border-[0.644px] border-solid inset-0 pointer-events-none rounded-[5.638px]" />
      <div className="content-stretch flex flex-col gap-[13.53px] items-start pb-[0.644px] pt-[14.174px] px-[14.174px] relative size-full">{children}</div>
    </div>
  );
}
type Icon2Props = {
  additionalClassNames?: string;
};

function Icon2({ children, additionalClassNames = "" }: React.PropsWithChildren<Icon2Props>) {
  return (
    <div className={clsx("size-[7.893px]", additionalClassNames)}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.89262 7.89262">
        {children}
      </svg>
    </div>
  );
}
type StatsCardProps = {
  additionalClassNames?: string;
};

function StatsCard({ children, additionalClassNames = "" }: React.PropsWithChildren<StatsCardProps>) {
  return (
    <div className={clsx("bg-[#f6f7f9] h-[49.611px] relative rounded-[5.638px] shrink-0", additionalClassNames)}>
      <div aria-hidden="true" className="absolute border-[0.644px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[5.638px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[9.664px] py-[0.644px] relative size-full">{children}</div>
    </div>
  );
}

function Container3({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex-[1_0_0] h-[30.604px] min-h-px min-w-px relative">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5.154px] items-start relative size-full">{children}</div>
    </div>
  );
}

function Button({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex-[1_0_0] h-[19.198px] min-h-px min-w-px relative rounded-[2.255px]">
      <div aria-hidden="true" className="absolute border-[#6d28d2] border-[0.644px] border-solid inset-0 pointer-events-none rounded-[2.255px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">{children}</div>
    </div>
  );
}
type Container2Props = {
  additionalClassNames?: string;
};

function Container2({ children, additionalClassNames = "" }: React.PropsWithChildren<Container2Props>) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.51px] items-center relative size-full">{children}</div>
    </div>
  );
}
type Container1Props = {
  additionalClassNames?: string;
};

function Container1({ children, additionalClassNames = "" }: React.PropsWithChildren<Container1Props>) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">{children}</div>
    </div>
  );
}
type Wrapper5Props = {
  additionalClassNames?: string;
};

function Wrapper5({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper5Props>) {
  return (
    <div className={additionalClassNames}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">{children}</div>
    </div>
  );
}
type Wrapper4Props = {
  additionalClassNames?: string;
};

function Wrapper4({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper4Props>) {
  return <Wrapper5 additionalClassNames={clsx("relative shrink-0", additionalClassNames)}>{children}</Wrapper5>;
}
type Wrapper3Props = {
  additionalClassNames?: string;
};

function Wrapper3({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper3Props>) {
  return (
    <div className={clsx("h-[20.099px] relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">{children}</div>
    </div>
  );
}

function Wrapper2({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-row items-center justify-center size-full">
      <div className="content-stretch flex gap-[5.154px] h-full items-center justify-center px-[2.577px] py-[5.154px] relative">{children}</div>
    </div>
  );
}
type Icon1Props = {
  additionalClassNames?: string;
};

function Icon1({ children, additionalClassNames = "" }: React.PropsWithChildren<Icon1Props>) {
  return (
    <div className={clsx("size-[9.02px]", additionalClassNames)}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.02013 9.02013">
        <g id="Icon">{children}</g>
      </svg>
    </div>
  );
}
type Wrapper1Props = {
  additionalClassNames?: string;
};

function Wrapper1({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper1Props>) {
  return (
    <div className={clsx("relative shrink-0 w-full", additionalClassNames)}>
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[6.765px] relative size-full">{children}</div>
      </div>
    </div>
  );
}
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return (
    <div className={clsx("relative size-[11.275px]", additionalClassNames)}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.2752 11.2752">
        <g id="Icon">{children}</g>
      </svg>
    </div>
  );
}
type Container23TabTextProps = {
  text: string;
};

function Container23TabText({ text }: Container23TabTextProps) {
  return (
    <div className="h-[25.772px] relative shrink-0">
      <Wrapper2>
        <p className="font-['Udemy_Sans_Web:medium',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#595c73] text-[9.02px] whitespace-nowrap">{text}</p>
      </Wrapper2>
    </div>
  );
}
type HeadingTextProps = {
  text: string;
};

function HeadingText({ text }: HeadingTextProps) {
  return (
    <div className="flex-[1_0_0] h-[14.819px] min-h-px min-w-px relative">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[14.819px] left-0 not-italic text-[#0a0a0a] text-[10.309px] top-0 tracking-[-0.2013px] whitespace-nowrap">{text}</p>
      </div>
    </div>
  );
}
type ContainerText4Props = {
  text: string;
  additionalClassNames?: string;
};

function ContainerText4({ text, additionalClassNames = "" }: ContainerText4Props) {
  return (
    <div className={clsx("h-[11.597px] relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[11.597px] left-0 not-italic text-[#0a0a0a] text-[7.732px] top-[0.64px] whitespace-nowrap">{text}</p>
      </div>
    </div>
  );
}
type Text3Props = {
  text: string;
  additionalClassNames?: string;
};

function Text3({ text, additionalClassNames = "" }: Text3Props) {
  return (
    <p className={clsx("absolute font-['Inter:Regular',sans-serif] font-normal leading-[0] left-0 not-italic text-[7.732px] top-[0.64px] whitespace-nowrap", additionalClassNames)}>
      <span className="leading-[11.597px]">{text}</span>
      <span className="leading-[11.597px] text-[#717182]">{` / 500 seats activated`}</span>
    </p>
  );
}
type TextText5Props = {
  text: string;
};

function TextText5({ text }: TextText5Props) {
  return (
    <div className="flex-[1_0_0] h-[13.53px] min-h-px min-w-px relative">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Udemy_Sans_Web:Medium',sans-serif] leading-[1.2] left-0 not-italic text-[#0a0a0a] text-[9.02px] top-0 whitespace-nowrap">{text}</p>
      </div>
    </div>
  );
}
type TextText4Props = {
  text: string;
  additionalClassNames?: string;
};

function TextText4({ text, additionalClassNames = "" }: TextText4Props) {
  return (
    <div className={clsx("h-[11.597px] relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[11.597px] left-0 not-italic text-[#717182] text-[7.732px] top-[0.64px] whitespace-nowrap">{text}</p>
      </div>
    </div>
  );
}
type Text2Props = {
  text: string;
  additionalClassNames?: string;
};

function Text2({ text, additionalClassNames = "" }: Text2Props) {
  return (
    <div className={clsx("absolute h-[13.53px] top-[2.26px]", additionalClassNames)}>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[13.53px] left-0 not-italic text-[#0a0a0a] text-[9.02px] top-0 tracking-[-0.0969px] whitespace-nowrap">{text}</p>
    </div>
  );
}
type TextProps = {
  text: string;
  additionalClassNames?: string;
};

function Text({ text, additionalClassNames = "" }: TextProps) {
  return (
    <div className={clsx("h-[13.53px] relative", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[13.53px] left-0 not-italic text-[#0a0a0a] text-[9.02px] top-0 tracking-[-0.0969px] whitespace-nowrap">{text}</p>
      </div>
    </div>
  );
}
type ContainerText3Props = {
  text: string;
};

function ContainerText3({ text }: ContainerText3Props) {
  return (
    <div className="h-[10.822px] relative shrink-0 w-full">
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[10.824px] left-[34px] not-italic text-[#717182] text-[7.732px] text-center top-0 whitespace-nowrap">{text}</p>
    </div>
  );
}
type ContainerText2Props = {
  text: string;
};

function ContainerText2({ text }: ContainerText2Props) {
  return (
    <div className="h-[10.822px] relative shrink-0 w-full">
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[10.824px] left-[29px] not-italic text-[#717182] text-[7.732px] text-center top-0 whitespace-nowrap">{text}</p>
    </div>
  );
}

function Container() {
  return (
    <Wrapper3 additionalClassNames="w-[49.55px]">
      <ContainerText1 text="1,000" />
      <div className="h-[10.822px] relative shrink-0 w-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[10.824px] left-[24.36px] not-italic text-[#717182] text-[7.732px] text-center top-0 whitespace-nowrap">{"Total licenses"}</p>
      </div>
    </Wrapper3>
  );
}
type ContainerText1Props = {
  text: string;
};

function ContainerText1({ text }: ContainerText1Props) {
  return (
    <div className="content-stretch flex h-[9.277px] items-start relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[9.278px] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[7.732px] text-center tracking-[0.1291px]">{text}</p>
    </div>
  );
}
type TextText3Props = {
  text: string;
  additionalClassNames?: string;
};

function TextText3({ text, additionalClassNames = "" }: TextText3Props) {
  return (
    <Wrapper5 additionalClassNames={clsx("h-[9.277px] relative shrink-0", additionalClassNames)}>
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[9.278px] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[7.732px]">{text}</p>
    </Wrapper5>
  );
}
type TextText2Props = {
  text: string;
};

function TextText2({ text }: TextText2Props) {
  return (
    <div className="h-[12.629px] relative shrink-0 w-[74.602px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[12.628px] left-0 not-italic text-[#717182] text-[9.02px] top-[0.32px] tracking-[-0.0969px] whitespace-nowrap">{text}</p>
      </div>
    </div>
  );
}
type ContainerTextProps = {
  text: string;
};

function ContainerText({ text }: ContainerTextProps) {
  return (
    <div className="content-stretch flex h-[13.918px] items-start relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Udemy_Sans_Web:Medium',sans-serif] leading-[1.1] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[15.463px]">{text}</p>
    </div>
  );
}

function Icon() {
  return (
    <Wrapper additionalClassNames="shrink-0">
      <path d={svgPaths.p3594bb60} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.939597" />
    </Wrapper>
  );
}
type TextText1Props = {
  text: string;
  additionalClassNames?: string;
};

function TextText1({ text, additionalClassNames = "" }: TextText1Props) {
  return (
    <div className={clsx("h-[14.431px] relative", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[14.432px] left-0 not-italic text-[#0a0a0a] text-[10.309px] top-[-0.32px] tracking-[-0.2013px] whitespace-nowrap">{text}</p>
      </div>
    </div>
  );
}
type TextTextProps = {
  text: string;
  additionalClassNames?: string;
};

function TextText({ text, additionalClassNames = "" }: TextTextProps) {
  return (
    <Wrapper5 additionalClassNames={clsx("h-[12.372px] relative shrink-0", additionalClassNames)}>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[12.37px] not-italic relative shrink-0 text-[#0a0a0a] text-[10.309px] tracking-[-0.2013px] whitespace-nowrap">{text}</p>
    </Wrapper5>
  );
}
type Text1Props = {
  text: string;
  additionalClassNames?: string;
};

function Text1({ text, additionalClassNames = "" }: Text1Props) {
  return (
    <div className={clsx("content-stretch flex items-start px-[6.765px] relative size-full", additionalClassNames)}>
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[12.37px] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[10.309px] tracking-[-0.2013px]">{text}</p>
    </div>
  );
}
type ButtonTextProps = {
  text: string;
};

function ButtonText({ text }: ButtonTextProps) {
  return (
    <div className="h-[21.393px] relative rounded-[2.255px] shrink-0 w-full">
      <Text1 text={text} additionalClassNames="py-[4.51px]" />
    </div>
  );
}

export default function MultiSkuNorthStarExperience() {
  return (
    <div className="bg-white relative size-full" data-name="Multi SKU North star experience">
      <div className="absolute bg-white h-[929.074px] left-0 top-0 w-[1017.342px]" data-name="App">
        <div className="absolute content-stretch flex h-[673.933px] items-start left-0 top-[46.39px] w-[1017.342px]" data-name="Container">
          <div className="bg-white h-[909.101px] relative shrink-0 w-[201.02px]" data-name="Sidebar">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip pr-[0.644px] relative rounded-[inherit] size-full">
              <div className="h-[37.238px] relative shrink-0 w-full" data-name="Container">
                <div aria-hidden="true" className="absolute border-[#d1d2e0] border-b-[0.644px] border-solid inset-0 pointer-events-none" />
                <div className="content-stretch flex flex-col items-start pb-[0.644px] pt-[9.02px] px-[9.02px] relative size-full">
                  <div className="content-stretch flex h-[18.554px] items-start relative shrink-0 w-full" data-name="Heading 2">
                    <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18.556px] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[15.463px] tracking-[0.0453px]">Admin tools</p>
                  </div>
                </div>
              </div>
              <div className="h-[421.767px] relative shrink-0 w-full" data-name="Navigation">
                <div className="content-stretch flex flex-col gap-[2.255px] items-start pt-[9.02px] px-[9.02px] relative size-full">
                  <ButtonText text="Overview" />
                  <div className="h-[206.492px] relative shrink-0 w-full" data-name="Container">
                    <div className="absolute content-stretch flex h-[21.393px] items-center justify-between left-0 px-[6.765px] rounded-[2.255px] top-0 w-[182.336px]" data-name="Container">
                      <TextText text="Manage users" additionalClassNames="w-[65.577px]" />
                      <div className="flex items-center justify-center relative shrink-0 size-[11.275px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
                        <div className="flex-none rotate-90">
                          <Wrapper>
                            <path d={svgPaths.p1d11d400} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.939597" />
                          </Wrapper>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex flex-col gap-[2.255px] h-[182.844px] items-start left-[9.02px] pt-[5.154px] top-[23.65px] w-[173.315px]" data-name="Container">
                      <div aria-hidden="true" className="absolute border-[#d1d2e0] border-solid border-t-[0.644px] inset-0 pointer-events-none" />
                      <Wrapper1 additionalClassNames="h-[23.451px]">
                        <Container1 additionalClassNames="h-[14.431px] w-[39.77px]">
                          <div className="flex-[1_0_0] h-[14.431px] min-h-px min-w-px relative" data-name="Text">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                              <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[14.432px] left-[20px] not-italic text-[#0a0a0a] text-[10.309px] text-center top-[-0.32px] tracking-[-0.2013px] whitespace-nowrap">All users</p>
                            </div>
                          </div>
                        </Container1>
                        <div className="h-[14.431px] relative shrink-0 w-[20.124px]" data-name="Text">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                            <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[14.432px] left-[10.64px] not-italic text-[#0a0a0a] text-[10.309px] text-center top-[-0.32px] tracking-[-0.2013px] whitespace-nowrap">(60)</p>
                          </div>
                        </div>
                      </Wrapper1>
                      <Wrapper1 additionalClassNames="h-[23.451px]">
                        <Container1 additionalClassNames="h-[14.431px] w-[70.294px]">
                          <TextText1 text="Licensed users" additionalClassNames="flex-[1_0_0] min-h-px min-w-px" />
                        </Container1>
                        <TextText1 text="(2390)" additionalClassNames="shrink-0 w-[32.406px]" />
                      </Wrapper1>
                      <Wrapper1 additionalClassNames="h-[23.451px]">
                        <Container1 additionalClassNames="h-[14.431px] w-[88.273px]">
                          <TextText1 text="Pending invitations" additionalClassNames="flex-[1_0_0] min-h-px min-w-px" />
                        </Container1>
                        <TextText1 text="(0)" additionalClassNames="shrink-0 w-[13.762px]" />
                      </Wrapper1>
                      <Wrapper1 additionalClassNames="h-[23.451px]">
                        <Container1 additionalClassNames="h-[14.431px] w-[84.191px]">
                          <TextText1 text="Deactivated users" additionalClassNames="flex-[1_0_0] min-h-px min-w-px" />
                        </Container1>
                        <TextText1 text="(0)" additionalClassNames="shrink-0 w-[13.762px]" />
                      </Wrapper1>
                      <div className="h-[23.451px] relative shrink-0 w-full" data-name="Button">
                        <div className="flex flex-row items-center size-full">
                          <div className="content-stretch flex items-center justify-between pl-[6.765px] pr-[78.257px] relative size-full">
                            <Container2 additionalClassNames="h-[14.431px] w-[88.294px]">
                              <div className="flex-[1_0_0] h-[14.431px] min-h-px min-w-px relative" data-name="Text">
                                <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                  <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[14.432px] left-[40px] not-italic text-[#0a0a0a] text-[10.309px] text-center top-[-0.32px] tracking-[-0.2013px] whitespace-nowrap">License requests</p>
                                </div>
                              </div>
                              <div className="bg-[#d4183d] rounded-[10809471px] shrink-0 size-[4.51px]" data-name="Container" />
                            </Container2>
                          </div>
                        </div>
                      </div>
                      <div className="h-[23.451px] relative shrink-0 w-full" data-name="Button">
                        <div className="flex flex-row items-center size-full">
                          <div className="content-stretch flex items-center justify-between pl-[6.765px] pr-[93.846px] relative size-full">
                            <Container1 additionalClassNames="h-[14.431px] w-[72.705px]">
                              <div className="flex-[1_0_0] h-[14.431px] min-h-px min-w-px relative" data-name="Text">
                                <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                  <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[14.432px] left-[36.36px] not-italic text-[#0a0a0a] text-[10.309px] text-center top-[-0.32px] tracking-[-0.2013px] whitespace-nowrap">Manage groups</p>
                                </div>
                              </div>
                            </Container1>
                          </div>
                        </div>
                      </div>
                      <div className="bg-[#f6f7f9] h-[23.451px] relative shrink-0 w-full" data-name="Button">
                        <div className="flex flex-row items-center size-full">
                          <div className="content-stretch flex items-center justify-between pl-[6.765px] pr-[88.591px] relative size-full">
                            <Container1 additionalClassNames="h-[14.431px] w-[77.96px]">
                              <div className="flex-[1_0_0] h-[14.431px] min-h-px min-w-px relative" data-name="Text">
                                <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                  <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[14.432px] left-[38.86px] not-italic text-[#6d28d2] text-[10.309px] text-center top-[-0.32px] tracking-[-0.2013px] whitespace-nowrap">Manage licenses</p>
                                </div>
                              </div>
                            </Container1>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Wrapper1 additionalClassNames="h-[21.393px] rounded-[2.255px]">
                    <TextText text="Insights and reporting" additionalClassNames="w-[102.171px]" />
                    <Wrapper additionalClassNames="shrink-0">
                      <path d={svgPaths.p1b0eee00} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.939597" />
                    </Wrapper>
                  </Wrapper1>
                  <Wrapper1 additionalClassNames="h-[21.393px] rounded-[2.255px]">
                    <TextText text="Manage content" additionalClassNames="w-[75.846px]" />
                    <Icon />
                  </Wrapper1>
                  <Wrapper1 additionalClassNames="h-[21.393px] rounded-[2.255px]">
                    <TextText text="Assigned learning" additionalClassNames="w-[83.149px]" />
                    <Wrapper additionalClassNames="shrink-0">
                      <path d={svgPaths.pc2e2c40} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.939597" />
                    </Wrapper>
                  </Wrapper1>
                  <ButtonText text="Billing" />
                  <Wrapper1 additionalClassNames="h-[25.903px]">
                    <TextText text="Manage company badges" additionalClassNames="w-[120.282px]" />
                    <div className="bg-[#e9ebef] h-[16.883px] relative rounded-[2.255px] shrink-0 w-[26.109px]" data-name="Text">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[12.37px] left-[4.51px] not-italic text-[#0a0a0a] text-[7.732px] top-[2.58px] tracking-[0.1289px] whitespace-nowrap">Beta</p>
                      </div>
                    </div>
                  </Wrapper1>
                  <div className="content-stretch flex flex-col h-[24.292px] items-start pt-[2.899px] relative shrink-0 w-full" data-name="Container">
                    <div aria-hidden="true" className="absolute border-[#d1d2e0] border-solid border-t-[0.644px] inset-0 pointer-events-none" />
                    <Wrapper1 additionalClassNames="h-[21.393px] rounded-[2.255px]">
                      <TextText text="Settings" additionalClassNames="w-[38.577px]" />
                      <Icon />
                    </Wrapper1>
                  </div>
                  <div className="h-[22.037px] relative shrink-0 w-full" data-name="Container">
                    <div aria-hidden="true" className="absolute border-[#d1d2e0] border-solid border-t-[0.644px] inset-0 pointer-events-none" />
                    <Text1 text="Resources" additionalClassNames="pb-[4.51px] pt-[5.154px]" />
                  </div>
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="absolute border-[#d1d2e0] border-r-[0.644px] border-solid inset-0 pointer-events-none" />
          </div>
          <div className="bg-white flex-[1_0_0] h-[891.06px] min-h-px min-w-px relative" data-name="Main Content">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[10.309px] pr-[84.403px] relative size-full">
              <div className="h-[1192.938px] relative shrink-0 w-full" data-name="Container">
                <div className="absolute content-stretch flex flex-col gap-[13.53px] items-start left-[15.46px] top-[13.53px] w-[690.685px]">
                  <div className="content-stretch flex flex-col gap-[4.51px] h-[45.488px] items-start relative shrink-0 w-full" data-name="Container">
                    <div className="content-stretch flex h-[24.74px] items-start relative shrink-0 w-full" data-name="Heading 1">
                      <p className="flex-[1_0_0] font-['Udemy_Sans_Web:Medium',sans-serif] leading-[1.1] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[20.617px]">Licenses</p>
                    </div>
                    <div className="h-[16.238px] relative shrink-0 w-full" data-name="Paragraph">
                      <p className="absolute font-['Udemy_Sans_Web:Light',sans-serif] leading-[0] left-0 not-italic text-[#0a0a0a] text-[0px] text-[11.597px] top-[0.32px] whitespace-nowrap">
                        <span className="leading-[1.5]">{`Get an overview of your licenses and distribute them across different departments or teams using license pools. `}</span>
                        <span className="leading-[1.5]">Learn more</span>
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[4.51px] h-[23.97px] items-center relative shrink-0 w-full" data-name="Container">
                    <div className="bg-[#6d28d2] h-[22.681px] relative rounded-[2.255px] shrink-0 w-[104.607px]" data-name="Button">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                        <div className="absolute flex items-center justify-center left-[6.77px] size-[9.02px] top-[6.83px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
                          <div className="-rotate-90 flex-none">
                            <Icon1 additionalClassNames="relative">
                              <path d={svgPaths.p3d790280} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                              <path d="M6.76508 6.38967V3.38296" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                              <path d="M4.88591 6.38925V1.87918" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                              <path d="M3.00666 6.38925V5.26173" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                            </Icon1>
                          </div>
                        </div>
                        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[11.726px] left-[18.04px] not-italic text-[9.02px] text-white top-[5.8px] tracking-[-0.0969px] whitespace-nowrap">View user adoption</p>
                      </div>
                    </div>
                    <div className="h-[23.97px] relative rounded-[2.255px] shrink-0 w-[79.435px]" data-name="Button">
                      <div aria-hidden="true" className="absolute border-[#6d28d2] border-[0.644px] border-solid inset-0 pointer-events-none rounded-[2.255px]" />
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                        <Icon1 additionalClassNames="absolute left-[7.41px] top-[7.47px]">
                          <path d={svgPaths.p1b539e00} id="Vector" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                          <path d={svgPaths.p3f850c60} id="Vector_2" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                          <path d="M4.5105 6.38927H4.51426" id="Vector_3" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                        </Icon1>
                        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[11.726px] left-[18.68px] not-italic text-[#6d28d2] text-[9.02px] top-[6.44px] tracking-[-0.0969px] whitespace-nowrap">Contact help</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[10.953px] h-[49.611px] items-start left-[14.18px] top-[157.21px] w-[690.685px]" data-name="Container">
                  <StatsCard additionalClassNames="w-[164.32px]">
                    <Container3>
                      <ContainerText text="3,000" />
                      <p className="font-['Udemy_Sans_Web:Light',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#2a2b3f] text-[9.02px] whitespace-nowrap">Total licenses purchased</p>
                    </Container3>
                  </StatsCard>
                  <StatsCard additionalClassNames="w-[118.435px]">
                    <Container3>
                      <ContainerText text="2,390" />
                      <p className="font-['Udemy_Sans_Web:Light',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#2a2b3f] text-[9.02px] whitespace-nowrap">Active licenses</p>
                    </Container3>
                  </StatsCard>
                  <StatsCard additionalClassNames="w-[134.446px]">
                    <Container3>
                      <ContainerText text="80%" />
                      <p className="font-['Udemy_Sans_Web:Light',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#2a2b3f] text-[9.02px] whitespace-nowrap">Average utilization</p>
                    </Container3>
                  </StatsCard>
                </div>
                <div className="absolute content-stretch flex flex-col h-[752.879px] items-start left-[15.46px] top-[219.06px] w-[690.685px]" data-name="Container">
                  <div className="content-stretch flex h-[36.081px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                    <Wrapper4 additionalClassNames="h-[15.463px] w-[110.174px]">
                      <p className="font-['Udemy_Sans_Web:Medium',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#0a0a0a] text-[11.597px] whitespace-nowrap">{`Licenses & Add ons`}</p>
                    </Wrapper4>
                    <div className="h-[11.728px] relative shrink-0 w-[72.513px]" data-name="Link">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[11.726px] left-0 not-italic text-[#6d28d2] text-[9.02px] top-[0.32px] tracking-[-0.0969px] whitespace-nowrap">About licenses</p>
                        <Icon1 additionalClassNames="absolute left-[63.49px] top-[1.35px]">
                          <path d={svgPaths.p256e8aa8} id="Vector" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                          <path d={svgPaths.p1b79ac00} id="Vector_2" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                          <path d={svgPaths.p22e5a440} id="Vector_3" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                        </Icon1>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[9.02px] h-[716.799px] items-start relative shrink-0 w-full" data-name="Container">
                    <LicenseCardWithAddOns additionalClassNames="h-[366.604px]">
                      <div className="content-stretch flex h-[19.198px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                        <Container1 additionalClassNames="h-[14.819px] w-[47.779px]">
                          <div className="flex-[1_0_0] h-[14.819px] min-h-px min-w-px relative" data-name="Heading 3">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                              <p className="absolute font-['Udemy_Sans_Web:Medium',sans-serif] leading-[1.2] left-0 not-italic text-[#0a0a0a] text-[10.309px] top-0 whitespace-nowrap">Enterprise</p>
                            </div>
                          </div>
                        </Container1>
                        <Container1 additionalClassNames="h-[19.198px] w-[72.579px]">
                          <Button>
                            <Icon1 additionalClassNames="absolute left-[5.15px] top-[5.09px]">
                              <path d={svgPaths.p2132d000} id="Vector" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                              <path d={svgPaths.p2b0ef200} id="Vector_2" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                              <path d={svgPaths.p2ca1a1c0} id="Vector_3" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                              <path d={svgPaths.p3dfd2e56} id="Vector_4" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                            </Icon1>
                            <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[10.824px] left-[16.43px] not-italic text-[#6d28d2] text-[7.732px] top-[4.19px] whitespace-nowrap">Manage users</p>
                          </Button>
                        </Container1>
                      </div>
                      <div className="content-stretch flex flex-col gap-[6.765px] h-[54.151px] items-start relative shrink-0 w-full" data-name="Container">
                        <div className="content-stretch flex h-[12.629px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                          <TextText2 text="License utilization" />
                          <TextText3 text="90%" additionalClassNames="w-[16.953px]" />
                        </div>
                        <div className="bg-[#ececf0] h-[3.383px] relative rounded-[64429.527px] shrink-0 w-full" data-name="Container">
                          <div className="content-stretch flex flex-col items-start pr-[66.237px] relative size-full">
                            <div className="bg-[#6d28d2] h-[3.383px] rounded-[64429.527px] shrink-0 w-full" data-name="Container" />
                          </div>
                        </div>
                        <div className="content-stretch flex h-[24.609px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                          <Container />
                          <Wrapper3 additionalClassNames="w-[57.534px]">
                            <ContainerText1 text="900" />
                            <ContainerText2 text="Currently in use" />
                          </Wrapper3>
                          <Wrapper3 additionalClassNames="w-[67.329px]">
                            <ContainerText1 text="100" />
                            <ContainerText3 text="Available to assign" />
                          </Wrapper3>
                        </div>
                      </div>
                      <div className="h-[339.544px] relative shrink-0 w-full" data-name="Container">
                        <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-solid border-t-[0.644px] inset-0 pointer-events-none" />
                        <div className="absolute content-stretch flex h-[22.55px] items-center justify-between left-[-1.93px] px-[4.51px] rounded-[2.255px] top-[9.12px] w-[662.336px]" data-name="Button">
                          <Container2 additionalClassNames="h-[13.53px] w-[115.233px]">
                            <Text text="Add-on seat tracking" additionalClassNames="flex-[1_0_0] min-h-px min-w-px" />
                            <TextText4 text="(5)" additionalClassNames="w-[10.691px]" />
                            <Icon2 additionalClassNames="relative shrink-0">
                              <g clipPath="url(#clip0_503_8722)" id="Icon">
                                <path d={svgPaths.p3ee7a80} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.657718" />
                                <path d="M3.94577 5.26175V3.94632" id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.657718" />
                                <path d="M3.94577 2.63083H3.94977" id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.657718" />
                              </g>
                              <defs>
                                <clipPath id="clip0_503_8722">
                                  <rect fill="white" height="7.89262" width="7.89262" />
                                </clipPath>
                              </defs>
                            </Icon2>
                          </Container2>
                          <Icon1 additionalClassNames="relative shrink-0">
                            <path d={svgPaths.p242c17c0} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                          </Icon1>
                        </div>
                        <div className="absolute content-stretch flex flex-col gap-[6.765px] h-[201.664px] items-start left-0 pl-[9.02px] top-[41.34px] w-[583.087px]" data-name="Container">
                          <div className="bg-[#ffeceb] h-[26.416px] relative rounded-[5.638px] shrink-0 w-full" data-name="Button">
                            <div aria-hidden="true" className="absolute border-[0.644px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[5.638px]" />
                            <div className="flex flex-row items-center size-full">
                              <div className="content-stretch flex items-center justify-between px-[7.409px] py-[0.644px] relative size-full">
                                <Container2 additionalClassNames="h-[11.597px] w-[238.364px]">
                                  <Icon1 additionalClassNames="relative shrink-0">
                                    <path d={svgPaths.pbc5ac00} id="Vector" stroke="var(--stroke-0, #2A2B3F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                                    <path d="M4.50956 6.01337V4.51001" id="Vector_2" stroke="var(--stroke-0, #2A2B3F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                                    <path d="M4.50956 3.00671H4.51331" id="Vector_3" stroke="var(--stroke-0, #2A2B3F)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                                  </Icon1>
                                  <div className="flex-[1_0_0] h-[11.597px] min-h-px min-w-px relative" data-name="Text">
                                    <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[11.597px] left-0 not-italic text-[#2a2b3f] text-[7.732px] top-[0.64px] whitespace-nowrap">We are not charging for over usage seats yet, however we recommend you to consider buying more add on seats</p>
                                    </div>
                                  </div>
                                </Container2>
                                <div className="h-[11.597px] relative shrink-0 w-[51.886px]" data-name="Container">
                                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[2.255px] items-center relative size-full">
                                    <div className="flex-[1_0_0] h-[11.597px] min-h-px min-w-px relative" data-name="Text">
                                      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[11.597px] left-[-22.55px] not-italic text-[#6d28d2] text-[7.732px] top-[0.64px] whitespace-nowrap">Contact support</p>
                                      </div>
                                    </div>
                                    <Icon2 additionalClassNames="relative shrink-0">
                                      <g id="Icon">
                                        <path d="M1.64444 3.94629H6.24847" id="Vector" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.657718" />
                                        <path d={svgPaths.p79cfa80} id="Vector_2" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.657718" />
                                      </g>
                                    </Icon2>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="gap-x-[7.087247848510742px] gap-y-[7.087247848510742px] grid grid-cols-[repeat(2,fit-content(100%))] grid-rows-[repeat(3,fit-content(100%))] h-[168.161px] relative shrink-0 w-[574.067px]">
                            <div className="bg-[#ffeceb] col-1 content-stretch flex flex-col gap-[4.51px] h-[51.544px] items-start pb-[0.644px] pt-[7.409px] px-[7.409px] relative rounded-[5.638px] row-1 shrink-0 w-[283.49px]" data-name="Container">
                              <div aria-hidden="true" className="absolute border-[0.644px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[5.638px]" />
                              <div className="content-stretch flex h-[13.53px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                                <Container2 additionalClassNames="h-[13.53px] w-[108.79px]">
                                  <TextText5 text="AI Roleplay Premium" />
                                  <div className="relative rounded-[10809471px] shrink-0 size-[10.148px]" data-name="Button">
                                    <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                      <Icon2 additionalClassNames="absolute left-[1.13px] top-[1.13px]">
                                        <g clipPath="url(#clip0_503_8732)" id="Icon">
                                          <path d={svgPaths.p27e9b480} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.657718" />
                                          <path d="M3.9464 5.2618V3.94636" id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.657718" />
                                          <path d="M3.9464 2.63087H3.9504" id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.657718" />
                                        </g>
                                        <defs>
                                          <clipPath id="clip0_503_8732">
                                            <rect fill="white" height="7.89262" width="7.89262" />
                                          </clipPath>
                                        </defs>
                                      </Icon2>
                                    </div>
                                  </div>
                                </Container2>
                                <div className="h-[11.597px] relative shrink-0 w-[20.28px]" data-name="Text">
                                  <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                    <p className="absolute font-['Udemy_Sans_Web:Bold',sans-serif] leading-[1.2] left-0 not-italic text-[#d51c0f] text-[7.732px] top-[0.64px] tracking-[0.1291px] whitespace-nowrap">102%</p>
                                  </div>
                                </div>
                              </div>
                              <div className="bg-[#ececf0] content-stretch flex flex-col h-[2.255px] items-start relative rounded-[64429.527px] shrink-0 w-full" data-name="Container">
                                <div className="bg-[#030213] h-[2.255px] rounded-[64429.527px] shrink-0 w-full" data-name="Container" />
                              </div>
                              <div className="content-stretch flex h-[11.597px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                                <div className="h-[11.597px] relative shrink-0 w-[91.938px]" data-name="Container">
                                  <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                    <Text3 text="510" additionalClassNames="text-[#d51c0f]" />
                                  </div>
                                </div>
                                <div className="h-[11.597px] relative shrink-0 w-[26.451px]" data-name="Container">
                                  <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                    <p className="absolute font-['Udemy_Sans_Web:Regular',sans-serif] leading-[1.4] left-0 not-italic text-[#2a2b3f] text-[7.732px] top-[0.64px] whitespace-nowrap">10 over</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="bg-[#fff6e5] col-2 content-stretch flex flex-col gap-[4.51px] h-[51.544px] items-start pb-[0.644px] pt-[7.409px] px-[7.409px] relative rounded-[5.638px] row-1 shrink-0 w-[283.49px]" data-name="Container">
                              <div aria-hidden="true" className="absolute border-[0.644px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[5.638px]" />
                              <div className="content-stretch flex h-[13.53px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                                <Container2 additionalClassNames="h-[13.53px] w-[43.656px]">
                                  <TextText5 text="Labs" />
                                  <div className="relative rounded-[10809471px] shrink-0 size-[10.148px]" data-name="Button">
                                    <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                      <Icon2 additionalClassNames="absolute left-[1.13px] top-[1.13px]">
                                        <g clipPath="url(#clip0_503_8766)" id="Icon">
                                          <path d={svgPaths.p2203b770} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.657718" />
                                          <path d="M3.94599 5.2618V3.94636" id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.657718" />
                                          <path d="M3.94599 2.63087H3.94999" id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.657718" />
                                        </g>
                                        <defs>
                                          <clipPath id="clip0_503_8766">
                                            <rect fill="white" height="7.89262" width="7.89262" />
                                          </clipPath>
                                        </defs>
                                      </Icon2>
                                    </div>
                                  </div>
                                </Container2>
                                <TextText4 text="98%" additionalClassNames="w-[17.018px]" />
                              </div>
                              <div className="bg-[#ececf0] h-[2.255px] relative rounded-[64429.527px] shrink-0 w-full" data-name="Container">
                                <div className="content-stretch flex flex-col items-start pr-[12.77px] relative size-full">
                                  <div className="bg-[#030213] h-[2.255px] rounded-[64429.527px] shrink-0 w-full" data-name="Container" />
                                </div>
                              </div>
                              <div className="content-stretch flex h-[11.597px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                                <div className="h-[11.597px] relative shrink-0 w-[93.468px]" data-name="Container">
                                  <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                    <Text3 text="490" additionalClassNames="text-[#0a0a0a]" />
                                  </div>
                                </div>
                                <ContainerText4 text="10 remaining" additionalClassNames="w-[46.43px]" />
                              </div>
                            </div>
                            <div className="bg-[#fff6e5] col-1 content-stretch flex flex-col gap-[4.51px] h-[50.899px] items-start pb-[0.644px] pt-[7.409px] px-[7.409px] relative rounded-[5.638px] row-2 shrink-0 w-[283.49px]" data-name="Container">
                              <div aria-hidden="true" className="absolute border-[0.644px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[5.638px]" />
                              <div className="content-stretch flex h-[13.53px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                                <Container2 additionalClassNames="h-[13.53px] w-[82.661px]">
                                  <TextText5 text="AI Connectors" />
                                  <div className="relative rounded-[10809471px] shrink-0 size-[10.148px]" data-name="Button">
                                    <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                      <Icon2 additionalClassNames="absolute left-[1.13px] top-[1.13px]">
                                        <g clipPath="url(#clip0_503_8785)" id="Icon">
                                          <path d={svgPaths.p268d870} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.657718" />
                                          <path d="M3.94611 5.26169V3.94625" id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.657718" />
                                          <path d="M3.94611 2.63076H3.95011" id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.657718" />
                                        </g>
                                        <defs>
                                          <clipPath id="clip0_503_8785">
                                            <rect fill="white" height="7.89262" width="7.89262" />
                                          </clipPath>
                                        </defs>
                                      </Icon2>
                                    </div>
                                  </div>
                                </Container2>
                                <TextText4 text="90%" additionalClassNames="w-[16.953px]" />
                              </div>
                              <div className="bg-[#ececf0] h-[2.255px] relative rounded-[64429.527px] shrink-0 w-full" data-name="Container">
                                <div className="content-stretch flex flex-col items-start pr-[63.851px] relative size-full">
                                  <div className="bg-[#030213] h-[2.255px] rounded-[64429.527px] shrink-0 w-full" data-name="Container" />
                                </div>
                              </div>
                              <div className="content-stretch flex h-[11.597px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                                <div className="h-[11.597px] relative shrink-0 w-[93.327px]" data-name="Container">
                                  <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                    <Text3 text="450" additionalClassNames="text-[#0a0a0a]" />
                                  </div>
                                </div>
                                <ContainerText4 text="50 remaining" additionalClassNames="w-[47.622px]" />
                              </div>
                            </div>
                            <div className="bg-white col-1 content-stretch flex flex-col gap-[4.51px] h-[50.899px] items-start pb-[0.644px] pt-[7.409px] px-[7.409px] relative rounded-[5.638px] row-3 shrink-0 w-[283.49px]" data-name="Container">
                              <div aria-hidden="true" className="absolute border-[0.644px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[5.638px]" />
                              <div className="content-stretch flex h-[13.53px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                                <Container1 additionalClassNames="h-[13.53px] w-[82.842px]">
                                  <TextText5 text="Grow with Google" />
                                </Container1>
                                <TextText4 text="60%" additionalClassNames="w-[16.953px]" />
                              </div>
                              <div className="bg-[#ececf0] h-[2.255px] relative rounded-[64429.527px] shrink-0 w-full" data-name="Container">
                                <div className="content-stretch flex flex-col items-start pr-[255.403px] relative size-full">
                                  <div className="bg-[#030213] h-[2.255px] rounded-[64429.527px] shrink-0 w-full" data-name="Container" />
                                </div>
                              </div>
                              <div className="content-stretch flex h-[11.597px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                                <div className="h-[11.597px] relative shrink-0 w-[93.287px]" data-name="Container">
                                  <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                    <Text3 text="300" additionalClassNames="text-[#0a0a0a]" />
                                  </div>
                                </div>
                                <ContainerText4 text="200 remaining" additionalClassNames="w-[52.379px]" />
                              </div>
                            </div>
                            <div className="bg-white col-2 content-stretch flex flex-col gap-[4.51px] h-[51.544px] items-start pb-[0.644px] pt-[7.409px] px-[7.409px] relative rounded-[5.638px] row-2 shrink-0 w-[283.49px]" data-name="Container">
                              <div aria-hidden="true" className="absolute border-[0.644px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[5.638px]" />
                              <div className="content-stretch flex h-[13.53px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                                <Container1 additionalClassNames="h-[13.53px] w-[98.587px]">
                                  <TextText5 text="AI Roleplay Enhanced" />
                                </Container1>
                                <TextText4 text="79%" additionalClassNames="w-[16.409px]" />
                              </div>
                              <div className="bg-[#ececf0] h-[2.255px] relative rounded-[64429.527px] shrink-0 w-full" data-name="Container">
                                <div className="content-stretch flex flex-col items-start pr-[134.089px] relative size-full">
                                  <div className="bg-[#030213] h-[2.255px] rounded-[64429.527px] shrink-0 w-full" data-name="Container" />
                                </div>
                              </div>
                              <div className="content-stretch flex h-[11.597px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                                <div className="h-[11.597px] relative shrink-0 w-[93.252px]" data-name="Container">
                                  <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                                    <Text3 text="395" additionalClassNames="text-[#0a0a0a]" />
                                  </div>
                                </div>
                                <ContainerText4 text="105 remaining" additionalClassNames="w-[51.206px]" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </LicenseCardWithAddOns>
                    <LicenseCardWithAddOns additionalClassNames="h-[115.228px]">
                      <div className="content-stretch flex h-[19.198px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                        <Container1 additionalClassNames="h-[14.819px] w-[59.824px]">
                          <HeadingText text="AI Readiness" />
                        </Container1>
                        <Container1 additionalClassNames="h-[19.198px] w-[72.579px]">
                          <Button>
                            <Icon1 additionalClassNames="absolute left-[5.15px] top-[5.09px]">
                              <path d={svgPaths.p28b12c40} id="Vector" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                              <path d={svgPaths.pe8e0480} id="Vector_2" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                              <path d={svgPaths.p27847980} id="Vector_3" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                              <path d={svgPaths.p34e2ee00} id="Vector_4" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                            </Icon1>
                            <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[10.824px] left-[16.43px] not-italic text-[#6d28d2] text-[7.732px] top-[4.19px] whitespace-nowrap">Manage users</p>
                          </Button>
                        </Container1>
                      </div>
                      <div className="content-stretch flex flex-col gap-[6.765px] h-[54.151px] items-start relative shrink-0 w-full" data-name="Container">
                        <div className="content-stretch flex h-[12.629px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                          <TextText2 text="License utilization" />
                          <TextText3 text="99%" additionalClassNames="w-[17.003px]" />
                        </div>
                        <div className="bg-[#ececf0] h-[3.383px] relative rounded-[64429.527px] shrink-0 w-full" data-name="Container">
                          <div className="content-stretch flex flex-col items-start pr-[6.624px] relative size-full">
                            <div className="bg-[#6d28d2] h-[3.383px] rounded-[64429.527px] shrink-0 w-full" data-name="Container" />
                          </div>
                        </div>
                        <div className="content-stretch flex h-[24.609px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                          <Container />
                          <Wrapper3 additionalClassNames="w-[57.534px]">
                            <ContainerText1 text="990" />
                            <ContainerText2 text="Currently in use" />
                          </Wrapper3>
                          <Wrapper3 additionalClassNames="w-[67.329px]">
                            <ContainerText1 text="10" />
                            <ContainerText3 text="Available to assign" />
                          </Wrapper3>
                        </div>
                      </div>
                    </LicenseCardWithAddOns>
                    <LicenseCardWithAddOns additionalClassNames="h-[115.228px]">
                      <div className="content-stretch flex h-[19.198px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                        <Container1 additionalClassNames="h-[14.819px] w-[45.946px]">
                          <HeadingText text="AI Growth" />
                        </Container1>
                        <Container1 additionalClassNames="h-[19.198px] w-[72.579px]">
                          <Button>
                            <Icon1 additionalClassNames="absolute left-[5.15px] top-[5.09px]">
                              <path d={svgPaths.pce646c0} id="Vector" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                              <path d={svgPaths.p3e02b080} id="Vector_2" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                              <path d={svgPaths.p180b2dc0} id="Vector_3" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                              <path d={svgPaths.p2ebead00} id="Vector_4" stroke="var(--stroke-0, #6D28D2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.751678" />
                            </Icon1>
                            <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[10.824px] left-[16.43px] not-italic text-[#6d28d2] text-[7.732px] top-[4.19px] whitespace-nowrap">Manage users</p>
                          </Button>
                        </Container1>
                      </div>
                      <div className="content-stretch flex flex-col gap-[6.765px] h-[54.151px] items-start relative shrink-0 w-full" data-name="Container">
                        <div className="content-stretch flex h-[12.629px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                          <TextText2 text="License utilization" />
                          <Wrapper4 additionalClassNames="h-[9.277px] w-[16.807px]">
                            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[9.278px] not-italic relative shrink-0 text-[#0a0a0a] text-[7.732px] whitespace-nowrap">50%</p>
                          </Wrapper4>
                        </div>
                        <div className="bg-[#ececf0] h-[3.383px] relative rounded-[64429.527px] shrink-0 w-full" data-name="Container">
                          <div className="content-stretch flex flex-col items-start pr-[331.168px] relative size-full">
                            <div className="bg-[#6d28d2] h-[3.383px] rounded-[64429.527px] shrink-0 w-full" data-name="Container" />
                          </div>
                        </div>
                        <div className="content-stretch flex h-[24.609px] items-center justify-between relative shrink-0 w-full" data-name="Container">
                          <Container />
                          <Wrapper3 additionalClassNames="w-[57.534px]">
                            <ContainerText1 text="500" />
                            <ContainerText2 text="Currently in use" />
                          </Wrapper3>
                          <Wrapper3 additionalClassNames="w-[67.329px]">
                            <ContainerText1 text="500" />
                            <ContainerText3 text="Available to assign" />
                          </Wrapper3>
                        </div>
                      </div>
                    </LicenseCardWithAddOns>
                  </div>
                </div>
                <div className="absolute left-[13.53px] top-[108.89px] w-[692.617px]" data-name="Tabs">
                  <div className="overflow-x-auto overflow-y-clip size-full">
                    <div className="content-stretch flex gap-[10.309px] items-start relative w-full">
                      <div className="h-[25.772px] relative shrink-0" data-name="Tab01">
                        <div aria-hidden="true" className="absolute border-[#33364a] border-b-[1.289px] border-solid inset-0 pointer-events-none" />
                        <Wrapper2>
                          <p className="font-['Udemy_Sans_Web:medium',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#2a2b3f] text-[9.02px] whitespace-nowrap">License overview</p>
                        </Wrapper2>
                      </div>
                      <Container23TabText text="License pools" />
                      <Container23TabText text="License assignment" />
                    </div>
                  </div>
                  <div aria-hidden="true" className="absolute border-[#d1d2e0] border-b-[0.644px] border-solid inset-0 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-white h-[46.389px] left-0 shadow-[0px_2.577px_7.732px_0px_rgba(0,0,0,0.08)] top-0 w-[1017.342px]" data-name="Header">
          <div className="absolute content-stretch flex gap-[13.53px] h-[18.04px] items-center left-[13.53px] top-[14.17px] w-[144.79px]" data-name="Container">
            <div className="bg-[#d4183d] h-[18.04px] relative rounded-[2.255px] shrink-0 w-[24.951px]" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[13.53px] left-[4.51px] not-italic text-[9.02px] text-white top-[2.26px] tracking-[-0.0969px] whitespace-nowrap">test</p>
              </div>
            </div>
            <div className="flex-[1_0_0] h-[13.53px] min-h-px min-w-px relative" data-name="Navigation">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[13.53px] items-center relative size-full">
                <Text text="Explore" additionalClassNames="shrink-0 w-[31.002px]" />
                <Text text="Learning paths" additionalClassNames="flex-[1_0_0] min-h-px min-w-px" />
              </div>
            </div>
          </div>
          <div className="absolute bg-white border-[#9194ac] border-[0.644px] border-solid h-[27.06px] left-[354.2px] rounded-[10809471px] top-[9.66px] w-[288.644px]" data-name="Container">
            <div className="absolute content-stretch flex h-[13.53px] items-center left-0 overflow-clip pl-[27.06px] pr-[9.02px] rounded-[10809471px] top-[6.12px] w-[287.356px]" data-name="Text Input">
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[9.02px] text-[rgba(113,113,130,0.5)] tracking-[-0.0969px] whitespace-nowrap">Search for anything</p>
            </div>
            <div className="absolute content-stretch flex flex-col items-start left-[9.02px] size-[11.275px] top-[7.25px]" data-name="Container">
              <div className="h-[11.275px] opacity-50 overflow-clip relative shrink-0 w-full" data-name="Icon">
                <div className="absolute inset-[12.5%_20.83%_20.83%_12.5%]" data-name="Vector">
                  <div className="absolute inset-[-6.25%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.45638 8.45638">
                      <path d={svgPaths.pb4c1780} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.939597" />
                    </svg>
                  </div>
                </div>
                <div className="absolute inset-[69.58%_12.49%_12.5%_69.59%]" data-name="Vector">
                  <div className="absolute inset-[-23.26%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.95973 2.95973">
                      <path d={svgPaths.p2db4f1c0} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.939597" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute h-[18.04px] left-[838.73px] top-[14.17px] w-[165.086px]" data-name="Container">
            <Text2 text="Teach" additionalClassNames="left-0 w-[24.841px]" />
            <Text2 text="My learning" additionalClassNames="left-[85.07px] w-[48.443px]" />
            <div className="absolute bg-[#030213] content-stretch flex items-center justify-center left-[147.05px] rounded-[10809471px] size-[18.04px] top-0" data-name="Container">
              <div className="h-[13.53px] relative shrink-0 w-[10.822px]" data-name="Text">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                  <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[13.53px] left-0 not-italic text-[9.02px] text-white top-0 tracking-[-0.0969px] whitespace-nowrap">LR</p>
                </div>
              </div>
            </div>
            <div className="absolute h-[13.53px] left-[38.37px] top-[2.26px] w-[33.171px]" data-name="Container">
              <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[13.53px] left-0 not-italic text-[#0a0a0a] text-[9.02px] top-0 tracking-[-0.0969px] whitespace-nowrap">Manage</p>
              <div className="absolute bg-[#d4183d] left-[33.17px] rounded-[10809471px] size-[4.51px] top-[-4.51px]" data-name="Container" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[1003.81px] size-0 top-[626.26px]" data-name="ToastManager" />
    </div>
  );
}