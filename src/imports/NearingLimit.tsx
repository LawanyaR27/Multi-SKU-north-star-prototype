import clsx from "clsx";
import svgPaths from "./svg-jpx7i79sxy";
import imgAvatarImage from "figma:asset/c3c7f1518ffb0ea5cc1e7ce5fa1b753070db57fb.png";
import imgProfessionalGrowthAchievement from "figma:asset/f9eb49b619594413879c838e335f734311dca753.png";
import imgVector1 from "figma:asset/8370f1f593267266feae6ce2f53eb5b3d6c82a2a.png";
import imgLearnerFeedbackPngPng from "figma:asset/c67456b1b0bd2fe075861896d0312b215141491a.png";
import imgContentWebp from "figma:asset/914ed8de241a45807ce5691674322c56ad7ff001.png";
import imgLeadingHighPerformanceTeamsWebp from "figma:asset/d811dfe7b5476cf99ac209786685162db27562d6.png";
import imgCoHortWebp from "figma:asset/caf728006d6d63c751f5c060913766f8bc9c62cb.png";
import { imgVector, imgGroup } from "./svg-gdtsr";

function Container3({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative">
      <div className="content-stretch flex flex-col items-start justify-between p-[16px] relative size-full">{children}</div>
    </div>
  );
}
type Container2Props = {
  additionalClassNames?: string;
};

function Container2({ children, additionalClassNames = "" }: React.PropsWithChildren<Container2Props>) {
  return (
    <div className={clsx("flex-[1_0_0] min-h-px min-w-px relative", additionalClassNames)}>
      <div className="content-stretch flex flex-col items-start pb-[24px] px-[24px] relative size-full">{children}</div>
    </div>
  );
}

function Background({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-[#f7f9fa] flex-[1_0_0] min-h-px min-w-px relative self-stretch">
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">{children}</div>
    </div>
  );
}
type Container1Props = {
  additionalClassNames?: string;
};

function Container1({ children, additionalClassNames = "" }: React.PropsWithChildren<Container1Props>) {
  return (
    <div className={clsx("relative shrink-0 w-full", additionalClassNames)}>
      <div className="content-stretch flex flex-col gap-[9.31px] items-start p-[24px] relative w-full">{children}</div>
    </div>
  );
}

function SubMenuItem({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-[#f6f7f9] relative shrink-0 w-[312px]">
      <div className="content-stretch flex gap-[24px] items-start pl-[32px] pr-[16px] py-[12px] relative w-full">{children}</div>
    </div>
  );
}

function MenuTile1({ children }: React.PropsWithChildren<{}>) {
  return (
    <button className="bg-white cursor-pointer relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start py-[4px] relative w-full">{children}</div>
    </button>
  );
}

function MenuTile({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-white relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start py-[4px] relative w-full">{children}</div>
    </div>
  );
}

function Wrapper8({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-row items-center size-full">
      <div className="content-stretch flex gap-[4px] items-center pr-[24px] relative w-full">{children}</div>
    </div>
  );
}

function Wrapper7({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[20px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        {children}
      </svg>
    </div>
  );
}

function Wrapper6({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="h-[20.998px] relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">{children}</div>
    </div>
  );
}

function Wrapper5({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-row items-center size-full">
      <div className="content-stretch flex gap-[24px] items-center px-[16px] py-[11px] relative w-full">{children}</div>
    </div>
  );
}

function SideMenuSubItemBlock({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="h-0 relative shrink-0">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col h-full items-start pb-[16px] pt-[8px] relative">{children}</div>
      </div>
    </div>
  );
}

function SideMenuItem({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-full">
      <Wrapper5>{children}</Wrapper5>
    </div>
  );
}

function Wrapper4({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative">
      <div className="flex flex-col font-['Udemy_Sans_Web:light',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#2a2b3f] text-[16px] text-ellipsis text-left whitespace-nowrap">
        <p className="leading-[1.6] overflow-hidden">{children}</p>
      </div>
    </div>
  );
}

function Wrapper3({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[648px] relative self-stretch shrink-0">
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',sans-serif] justify-center leading-[0] max-h-[21.600000381469727px] not-italic relative shrink-0 text-[#2d2f31] text-[18px] whitespace-nowrap">
        <p className="leading-[21.6px]">{children}</p>
      </div>
    </div>
  );
}

function Wrapper2({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[14px]">
      <div className="absolute inset-[14.92%_18.75%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.75 9.82105">
          {children}
        </svg>
      </div>
    </div>
  );
}
type Wrapper1Props = {
  additionalClassNames?: string;
};

function Wrapper1({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper1Props>) {
  return (
    <div className={clsx("relative rounded-[4px] shrink-0", additionalClassNames)}>
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[4px] relative">{children}</div>
      </div>
    </div>
  );
}

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center py-[11.5px] relative">
          <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2a2b3f] text-[14px] whitespace-nowrap">{children}</div>
        </div>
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
    <div className={clsx("content-stretch flex flex-col items-start py-[4px] relative shrink-0", additionalClassNames)}>
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        <p className="leading-[19.6px]">{text}</p>
      </div>
    </div>
  );
}
type HeadingProps = {
  text: string;
  text1: string;
};

function Heading({ text, text1 }: HeadingProps) {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[600px] pt-[24px] relative shrink-0 w-full">
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[22.4px] not-italic relative shrink-0 text-[#2d2f31] text-[16px] w-full">
        <p className="mb-0">{text}</p>
        <p>{text1}</p>
      </div>
    </div>
  );
}
type Text2Props = {
  text: string;
};

function Text2({ text }: Text2Props) {
  return (
    <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2f31] text-[0px] whitespace-nowrap">
      <p className="text-[16px]">
        <span className="font-['Udemy_Sans_Web:Regular',sans-serif] leading-[22.4px]">{`Popular in `}</span>
        <span className="font-['Udemy_Sans_Web:Bold',sans-serif] leading-[22.4px]">{text}</span>
      </p>
    </div>
  );
}
type MarginTextProps = {
  text: string;
};

function MarginText({ text }: MarginTextProps) {
  return (
    <div className="content-stretch flex flex-col items-start pl-[8px] relative shrink-0">
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2f31] text-[12px] whitespace-nowrap">
        <p className="leading-[16.8px]">{text}</p>
      </div>
    </div>
  );
}
type HeadingText2Props = {
  text: string;
};

function HeadingText2({ text }: HeadingText2Props) {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[648px] relative shrink-0 w-full">
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2f31] text-[18px] w-full">
        <p className="leading-[21.6px]">{text}</p>
      </div>
    </div>
  );
}

function Svg1() {
  return (
    <div className="relative shrink-0 size-[24px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="icon-trending-graph">
          <path d={svgPaths.p8cd0a80} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container31Helper() {
  return (
    <div className="h-[156px] relative shrink-0 w-0">
      <div className="absolute inset-[0_-0.5px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 156">
          <path d="M0.5 0V156" id="Vector 31" stroke="var(--stroke-0, #E9EAF2)" />
        </svg>
      </div>
    </div>
  );
}
type GenericRibbonTextProps = {
  text: string;
};

function GenericRibbonText({ text }: GenericRibbonTextProps) {
  return (
    <Wrapper1 additionalClassNames="bg-[#e9eaf2]">
      <Wrapper2>
        <path d={svgPaths.p2198c800} fill="var(--fill-0, #33364A)" id="Vector" />
      </Wrapper2>
      <div className="flex flex-col font-['Udemy_Sans_Web:bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#33364a] text-[12px] tracking-[0.2004px] whitespace-nowrap">
        <p className="leading-[1.2]">{text}</p>
      </div>
    </Wrapper1>
  );
}
type PercentageInfoTextProps = {
  text: string;
};

function PercentageInfoText({ text }: PercentageInfoTextProps) {
  return (
    <div className="col-1 content-stretch flex gap-[4px] items-center ml-0 mt-0 relative row-1 w-[81px]">
      <div className="flex flex-col font-['Udemy_Sans_Web:medium',sans-serif] h-[30px] justify-end leading-[0] not-italic relative shrink-0 text-[#2a2b3f] text-[24px] w-[59px]">
        <p className="leading-[1.1]">{text}</p>
      </div>
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Percentage Info Icon">
        <div className="absolute inset-[8.33%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
            <path d={svgPaths.p31c1a480} fill="var(--fill-0, #595C73)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}
type TextText2Props = {
  text: string;
};

function TextText2({ text }: TextText2Props) {
  return (
    <Wrapper6 additionalClassNames="w-[15.017px]">
      <p className="-translate-x-full absolute font-['Udemy_Sans_Web:bold',sans-serif] leading-[1.2] left-[15.13px] not-italic text-[#2a2b3f] text-[12px] text-right top-[3.56px] tracking-[0.2004px] whitespace-nowrap">{text}</p>
    </Wrapper6>
  );
}
type TextText1Props = {
  text: string;
};

function TextText1({ text }: TextText1Props) {
  return (
    <Wrapper6 additionalClassNames="w-[17.179px]">
      <p className="-translate-x-full absolute font-['Udemy_Sans_Web:bold',sans-serif] leading-[1.2] left-[17.29px] not-italic text-[#2a2b3f] text-[12px] text-right top-[3.56px] tracking-[0.2004px] whitespace-nowrap">{text}</p>
    </Wrapper6>
  );
}
type TextTextProps = {
  text: string;
  additionalClassNames?: string;
};

function TextText({ text, additionalClassNames = "" }: TextTextProps) {
  return (
    <Wrapper6 additionalClassNames={additionalClassNames}>
      <p className="absolute font-['Udemy_Sans_Web:light',sans-serif] leading-[1.6] left-0 not-italic text-[#0a0a0a] text-[14px] top-[0.22px] whitespace-nowrap">{text}</p>
    </Wrapper6>
  );
}
type Helper1Props = {
  text: string;
  text1: string;
};

function Helper1({ text, text1 }: Helper1Props) {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-full">
      <p className="font-['Udemy_Sans_Web:medium',sans-serif] leading-[1.2] relative shrink-0 text-[#2a2b3f] text-[14px] w-full">{text}</p>
      <p className="font-['Udemy_Sans_Web:Regular',sans-serif] leading-[1.4] relative shrink-0 text-[#717182] text-[12px] w-full">{text1}</p>
    </div>
  );
}
type ButtonTextProps = {
  text: string;
  additionalClassNames?: string;
};

function ButtonText({ text, additionalClassNames = "" }: ButtonTextProps) {
  return (
    <div className={clsx("min-w-[80px] relative rounded-[4px] shrink-0", additionalClassNames)}>
      <div className="flex flex-row items-center justify-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[4px] items-center justify-center min-w-[inherit] px-[12px] py-[11.5px] relative w-full">
          <div className="flex flex-col font-['Udemy_Sans_Web:bold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#6d28d2] text-[14px] text-ellipsis whitespace-nowrap">
            <p className="leading-[1.2] overflow-hidden">{text}</p>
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
  );
}

function Frame() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[16px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon-expand">
          <path d={svgPaths.p127a9a80} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}
type ContainerTextProps = {
  text: string;
};

function ContainerText({ text }: ContainerTextProps) {
  return (
    <div className="content-stretch flex flex-col items-center overflow-clip relative shrink-0">
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2f31] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[16.8px]">{text}</p>
      </div>
    </div>
  );
}
type Text1Props = {
  text: string;
  additionalClassNames?: string;
};

function Text1({ text, additionalClassNames = "" }: Text1Props) {
  return (
    <div className={clsx("flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#5022c3] text-[16px]", additionalClassNames)}>
      <p className="[text-decoration-skip-ink:none] decoration-solid leading-[22.4px] underline">{text}</p>
    </div>
  );
}
type TextProps = {
  text: string;
  additionalClassNames?: string;
};

function Text({ text, additionalClassNames = "" }: TextProps) {
  return (
    <div className={clsx("content-stretch flex items-start relative shrink-0", additionalClassNames)}>
      <Text1 text={text} additionalClassNames="shrink-0 whitespace-nowrap" />
    </div>
  );
}
type ContainerProps = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function Container({ text, text1, additionalClassNames = "" }: ContainerProps) {
  return (
    <div className={clsx("content-stretch flex flex-col items-start relative shrink-0", additionalClassNames)}>
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[22.4px] not-italic relative shrink-0 text-[#2d2f31] text-[16px] whitespace-nowrap">
        <p className="mb-0">{text}</p>
        <p>{text1}</p>
      </div>
    </div>
  );
}

function Svg() {
  return (
    <Wrapper7>
      <g clipPath="url(#clip0_481_4509)" id="icon-lightbulb">
        <path d={svgPaths.pe8a5400} fill="var(--fill-0, black)" id="Vector" />
      </g>
      <defs>
        <clipPath id="clip0_481_4509">
          <rect fill="white" height="20" width="20" />
        </clipPath>
      </defs>
    </Wrapper7>
  );
}
type HeadingText1Props = {
  text: string;
  additionalClassNames?: string;
};

function HeadingText1({ text, additionalClassNames = "" }: HeadingText1Props) {
  return (
    <div className={clsx("content-stretch flex flex-col items-start max-w-[600px] relative shrink-0", additionalClassNames)}>
      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2f31] text-[16px] w-full">
        <p className="leading-[22.4px]">{text}</p>
      </div>
    </div>
  );
}
type HeadingTextProps = {
  text: string;
};

function HeadingText({ text }: HeadingTextProps) {
  return <Wrapper3>{text}</Wrapper3>;
}

function TrendingFlame() {
  return (
    <Wrapper2>
      <path d={svgPaths.p2198c800} fill="var(--fill-0, #123825)" id="Vector" />
    </Wrapper2>
  );
}
type LabelText1Props = {
  text: string;
};

function LabelText1({ text }: LabelText1Props) {
  return <Wrapper4>{text}</Wrapper4>;
}

function ExpandIcon() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="col-1 ml-0 mt-0 overflow-clip relative row-1 size-[24px]" data-name="icon">
        <div className="absolute bottom-[33.33%] left-1/4 right-1/4 top-[35.79%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7.41">
            <path d={svgPaths.p180a8a80} fill="var(--fill-0, #2A2B3F)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}
type LabelTextProps = {
  text: string;
};

function LabelText({ text }: LabelTextProps) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative">
      <p className="font-['Udemy_Sans_Web:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#2a2b3f] text-[16px] text-left whitespace-nowrap">{text}</p>
    </div>
  );
}
type HeaderCustomHeaderButtonTextProps = {
  text: string;
};

function HeaderCustomHeaderButtonText({ text }: HeaderCustomHeaderButtonTextProps) {
  return (
    <Wrapper>
      <p className="leading-[1.4]">{text}</p>
    </Wrapper>
  );
}
type HeaderTextProps = {
  text: string;
};

function HeaderText({ text }: HeaderTextProps) {
  return (
    <Wrapper>
      <p className="leading-[1.2]">{text}</p>
    </Wrapper>
  );
}

function Helper() {
  return (
    <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
      <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
        <div className="relative shrink-0 size-[24px]" data-name="Search">
          <div className="absolute inset-[14.83%_14.84%_14.82%_14.83%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.8778 16.8825">
              <path d={svgPaths.p3a4d7e80} fill="var(--fill-0, #2A2B3F)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Vector1() {
  return (
    <div className="absolute inset-[15.5%_10.42%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 16.5595">
        <path d={svgPaths.p1c538e00} fill="var(--fill-0, #2A2B3F)" id="Vector" />
      </svg>
    </div>
  );
}

function AvatarImage() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 rounded-[100px] size-[32px] top-1/2">
      <div className="absolute inset-0 pointer-events-none rounded-[100px]" data-name="AvatarImage">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[100px] size-full" src={imgAvatarImage} />
        <div aria-hidden="true" className="absolute border border-[#d1d2e0] border-solid inset-0 rounded-[100px]" />
      </div>
    </div>
  );
}

function NotificationBadge() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%+10px)] size-[12px] top-[calc(50%-10px)]">
      <div className="absolute flex inset-0 items-center justify-center">
        <div className="flex-none rotate-180 size-[12px]">
          <div className="relative size-full" data-name="Background">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path d={svgPaths.p16cd99f0} fill="var(--fill-0, #A435F0)" id="Background" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
type NotificationBadgeTextProps = {
  text: string;
};

function NotificationBadgeText({ text }: NotificationBadgeTextProps) {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%+13px)] size-[22px] top-[calc(50%-13px)]">
      <div className="absolute flex inset-0 items-center justify-center">
        <div className="flex-none rotate-180 size-[22px]">
          <div className="relative size-full" data-name="Background">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
              <path d={svgPaths.p3b82fcc0} fill="var(--fill-0, #A435F0)" id="Background" />
            </svg>
          </div>
        </div>
      </div>
      <p className="absolute font-['SF_Pro_Display:Bold',sans-serif] leading-[1.4] left-[4px] not-italic right-[4px] text-[10px] text-center text-white top-[calc(50%-7px)] tracking-[0.2px]">{text}</p>
    </div>
  );
}

function Vector() {
  return (
    <div className="absolute inset-[9.75%_10.86%_9.8%_10.92%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7736 19.3078">
        <path d={svgPaths.p2dc6e360} fill="var(--fill-0, #2A2B3F)" id="Vector" />
      </svg>
    </div>
  );
}

function Cart({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-name="Cart">
      <Vector />
    </div>
  );
}
type NotificationButtonProps = {
  className?: string;
  showAvatar?: boolean;
  showNotifcationBadge?: boolean;
  showNotifcationDot?: boolean;
  stateStyle?: "hover" | "avatar" | "icon";
};

function NotificationButton({ className, showAvatar = true, showNotifcationBadge = false, showNotifcationDot = true, stateStyle = "icon" }: NotificationButtonProps) {
  const isAvatar = stateStyle === "avatar";
  const isHover = stateStyle === "hover";
  const isIcon = stateStyle === "icon";
  return (
    <div className={className || "h-[48px] relative w-[32px]"}>
      {isHover && (
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="Cart">
          <Vector />
        </div>
      )}
      {isHover && showNotifcationBadge && <NotificationBadgeText text="9+" />}
      {isHover && showNotifcationDot && <NotificationBadge />}
      {isAvatar && showAvatar && <AvatarImage />}
      {isAvatar && showNotifcationDot && <NotificationBadge />}
      {isIcon && <Cart className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" />}
      {isIcon && showNotifcationBadge && <NotificationBadgeText text="9+" />}
      {isIcon && showNotifcationDot && <NotificationBadge />}
    </div>
  );
}
type NavSearchInputProps = {
  className?: string;
  state?: "Default" | "hover" | "Active" | "Inpu";
};

function NavSearchInput({ className, state = "Default" }: NavSearchInputProps) {
  const isActiveOrInpu = ["Active", "Inpu"].includes(state);
  return (
    <div className={className || `relative rounded-[50px] w-[338px] ${["hover", "Active", "Inpu"].includes(state) ? "bg-[#f6f7f9]" : "bg-white"}`}>
      <div aria-hidden="true" className={`absolute border-solid inset-0 pointer-events-none rounded-[50px] ${state === "Inpu" ? "border-[#9194ac] border-[1.5px]" : state === "Active" ? "border-[#6d28d2] border-[1.5px]" : "border border-[#9194ac]"}`} />
      <Wrapper8>
        <div className={`relative rounded-[4px] shrink-0 size-[48px] ${isActiveOrInpu ? "" : "opacity-50"}`} data-name="IconButton">
          <Helper />
        </div>
        <div className={`flex flex-[1_0_0] flex-col font-["Udemy_Sans_Web:light",sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis whitespace-nowrap ${isActiveOrInpu ? "text-[#2a2b3f]" : "text-[#595c73]"}`}>
          <p className="leading-[1.6] overflow-hidden">{isActiveOrInpu ? "Python|" : state === "hover" ? "Search for anything" : "Search for anything"}</p>
        </div>
      </Wrapper8>
    </div>
  );
}
type HeaderProps = {
  className?: string;
  subNavigation?: "default" | "homepage-categories" | "topics-page";
};

function Header({ className, subNavigation = "default" }: HeaderProps) {
  const isDefault = subNavigation === "default";
  const isHomepageCategoriesOrTopicsPage = ["homepage-categories", "topics-page"].includes(subNavigation);
  return (
    <div className={className || "relative shadow-[0px_2px_4px_0px_rgba(6,17,118,0.08),0px_4px_12px_0px_rgba(6,17,118,0.08)] w-[1440px]"}>
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col items-end relative w-full">
          <div className="bg-white relative shrink-0 w-full" data-name="TopWebNavigation">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[24px] items-center px-[24px] py-[12px] relative w-full">
                <div className="h-[33.963px] relative shrink-0 w-[90.343px]" data-name="UdemyLogo">
                  <div className="absolute inset-[0_84.46%_76.14%_0]" data-name="Vector">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox={isDefault ? "0 0 14.0356 8.10348" : "0 0 33.0613 19.088"}>
                      <path d={isDefault ? svgPaths.p3e839400 : svgPaths.p3e994b00} fill="var(--fill-0, #A435F0)" id="Vector" />
                    </svg>
                  </div>
                  <div className="absolute inset-[33.88%_84.46%_19.88%_0]" data-name="Vector">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox={isDefault ? "0 0 14.0356 15.7054" : "0 0 33.0613 36.9947"}>
                      <path d={isDefault ? svgPaths.p210a9180 : svgPaths.p358caa00} fill={isDefault ? "var(--fill-0, #16161D)" : "var(--fill-0, #2A2B3F)"} id="Vector" />
                    </svg>
                  </div>
                  <div className="absolute inset-[32.62%_45.38%_19.97%_37.36%]" data-name="Vector">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox={isDefault ? "0 0 15.5843 16.1005" : "0 0 36.7093 37.9253"}>
                      <path d={isDefault ? svgPaths.p33338700 : svgPaths.p23ad7c00} fill={isDefault ? "var(--fill-0, #16161D)" : "var(--fill-0, #2A2B3F)"} id="Vector" />
                    </svg>
                  </div>
                  <div className="absolute inset-[33.88%_0_0_81.71%]" data-name="Vector">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox={isDefault ? "0 0 16.5273 22.4572" : "0 0 38.9307 52.8987"}>
                      <path d={isDefault ? svgPaths.p3d90aa80 : svgPaths.p12b1c180} fill={isDefault ? "var(--fill-0, #16161D)" : "var(--fill-0, #2A2B3F)"} id="Vector" />
                    </svg>
                  </div>
                  <div className="absolute inset-[16.61%_64.59%_20.06%_17.49%]" data-name="Vector">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox={isDefault ? "0 0 16.1911 21.5074" : "0 0 38.1387 50.6613"}>
                      <path d={isDefault ? svgPaths.p21cf6800 : svgPaths.pa948100} fill={isDefault ? "var(--fill-0, #16161D)" : "var(--fill-0, #2A2B3F)"} id="Vector" />
                    </svg>
                  </div>
                  <div className="absolute inset-[32.98%_18.68%_21.04%_56.57%]" data-name="Vector">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox={isDefault ? "0 0 22.3576 15.6149" : "0 0 52.664 36.7813"}>
                      <path d={isDefault ? svgPaths.p132fda00 : svgPaths.p72b8c00} fill={isDefault ? "var(--fill-0, #16161D)" : "var(--fill-0, #2A2B3F)"} id="Vector" />
                    </svg>
                  </div>
                </div>
                <HeaderText text="Explore" />
                {isHomepageCategoriesOrTopicsPage && (
                  <>
                    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[50px]" data-name="NavSearchInput">
                      <div aria-hidden="true" className="absolute border border-[#9194ac] border-solid inset-0 pointer-events-none rounded-[50px]" />
                      <Wrapper8>
                        <div className="opacity-50 relative rounded-[4px] shrink-0 size-[48px]" data-name="IconButton">
                          <Helper />
                        </div>
                        <div className="flex flex-[1_0_0] flex-col font-['Udemy_Sans_Web:light',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#595c73] text-[14px] text-ellipsis whitespace-nowrap">
                          <p className="leading-[1.6] overflow-hidden">Search for anything</p>
                        </div>
                      </Wrapper8>
                    </div>
                    <HeaderText text="Udemy Business" />
                    <HeaderText text="Instructor" />
                    <HeaderText text="My learning" />
                    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="MarketplaceIcons">
                      <div className="h-[48px] relative shrink-0 w-[32px]" data-name="Wishlist">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="WishlistOutline">
                          <Vector1 />
                        </div>
                      </div>
                      <div className="h-[48px] relative shrink-0 w-[32px]" data-name="Cart">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="Cart">
                          <Vector />
                        </div>
                        <NotificationBadgeText text="9+" />
                      </div>
                      <div className="h-[48px] relative shrink-0 w-[32px]" data-name="Bell">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="Notification">
                          <div className="absolute inset-[10%_18.75%_10.03%_18.75%]" data-name="Vector">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 19.1923">
                              <path d={svgPaths.p3b858e00} fill="var(--fill-0, #2A2B3F)" id="Vector" />
                            </svg>
                          </div>
                        </div>
                        <NotificationBadge />
                      </div>
                    </div>
                    <div className="h-[48px] relative shrink-0 w-[32px]" data-name="Avatar">
                      <AvatarImage />
                      <NotificationBadge />
                    </div>
                  </>
                )}
                {isDefault && (
                  <>
                    <NavSearchInput className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[50px]" />
                    <HeaderText text="Udemy Business" />
                    <HeaderText text="Instructor" />
                    <HeaderText text="My learning" />
                    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="MarketplaceIcons">
                      <div className="h-[48px] relative shrink-0 w-[32px]" data-name="Wishlist">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="WishlistOutline">
                          <Vector1 />
                        </div>
                      </div>
                      <div className="h-[48px] relative shrink-0 w-[32px]" data-name="Cart">
                        <Cart className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" />
                        <NotificationBadgeText text="9+" />
                      </div>
                      <NotificationButton className="h-[48px] relative shrink-0 w-[32px]" />
                    </div>
                    <div className="h-[48px] relative shrink-0 w-[32px]" data-name="Avatar">
                      <AvatarImage />
                      <NotificationBadge />
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          {subNavigation === "homepage-categories" && (
            <div className="bg-white relative shrink-0 w-full" data-name="CategoriesLinkbar">
              <div aria-hidden="true" className="absolute border-[#d1d2e0] border-solid border-t inset-0 pointer-events-none" />
              <div className="flex flex-col items-center size-full">
                <div className="content-stretch flex flex-col items-center py-[4px] relative w-full">
                  <div className="content-stretch flex gap-[32px] items-start justify-center relative shrink-0" data-name="MarketplaceTopics">
                    <HeaderCustomHeaderButtonText text="Business" />
                    <HeaderCustomHeaderButtonText text="Business" />
                    <HeaderCustomHeaderButtonText text="Business" />
                    <HeaderCustomHeaderButtonText text="Business" />
                    <HeaderCustomHeaderButtonText text="Business" />
                    <HeaderCustomHeaderButtonText text="Business" />
                    <HeaderCustomHeaderButtonText text="Business" />
                    <HeaderCustomHeaderButtonText text="Business" />
                    <HeaderCustomHeaderButtonText text="Business" />
                  </div>
                </div>
              </div>
            </div>
          )}
          {subNavigation === "topics-page" && (
            <div className="h-[48px] relative shrink-0 w-full" data-name="MarketplaceTopicPageMenu">
              <div className="overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-start relative size-full">
                  <div className="bg-white content-stretch flex h-[48px] items-center px-[24px] relative shrink-0 w-[150px]" data-name="SubcategoryTitle">
                    <HeaderCustomHeaderButtonText text="Business" />
                    <div className="-translate-y-1/2 absolute h-[48px] left-[136px] top-1/2 w-[13.714px]">
                      <div className="absolute inset-[-0.53%_-4.2%_-0.51%_-3.19%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.7271 48.4963">
                          <path d={svgPaths.p32fbf300} id="Vector 1" stroke="var(--stroke-0, #D1D2E0)" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative" data-name="TopicContainer">
                    <div className="content-stretch flex gap-[32px] items-start px-[16px] py-[4px] relative w-full">
                      <HeaderText text="Business" />
                      <HeaderText text="Business" />
                      <HeaderText text="Business" />
                      <HeaderText text="Business" />
                      <HeaderText text="Business" />
                      <HeaderText text="Business" />
                      <HeaderText text="Business" />
                      <HeaderText text="Business" />
                    </div>
                  </div>
                </div>
              </div>
              <div aria-hidden="true" className="absolute border-[#d1d2e0] border-solid border-t inset-0 pointer-events-none" />
            </div>
          )}
        </div>
      </div>
    </div>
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

export default function NearingLimit() {
  return (
    <div className="bg-white relative size-full" data-name="Nearing limit">
      <div className="absolute content-stretch flex flex-col inset-[72px_0_-366.65px_0] items-start" data-name="Container">
        <div className="bg-white content-stretch flex items-start min-h-[735px] relative shrink-0 w-full" data-name="Background">
          <div className="bg-white h-[1957px] relative shrink-0 w-[312px]" data-name="SideMenu">
            <div className="overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex flex-col items-start relative size-full">
                <div className="relative shrink-0 w-full" data-name="TopTitle">
                  <div className="flex flex-col items-end justify-center overflow-clip rounded-[inherit] size-full">
                    <div className="content-stretch flex flex-col gap-[16px] items-end justify-center pb-[32px] pt-[16px] px-[16px] relative w-full">
                      <button className="block cursor-pointer relative shrink-0 size-[24px]" data-name="ArrowLeft">
                        <div className="absolute inset-[20.03%_19.54%]" data-name="Vector">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.623 14.3839">
                            <path d={svgPaths.p300e1440} fill="var(--fill-0, #2A2B3F)" id="Vector" />
                          </svg>
                        </div>
                      </button>
                      <div className="content-stretch flex gap-[8px] items-end relative shrink-0 w-full" data-name="title-logo">
                        <div className="h-[34px] overflow-clip relative shrink-0 w-[28px]" data-name="logo">
                          <div className="absolute flex h-[34px] items-center justify-center left-[5.59px] top-0 w-[17.415px]">
                            <div className="-scale-y-100 flex-none rotate-180">
                              <div className="h-[34px] relative w-[17.415px]" data-name="UdemyLogo">
                                <div className="absolute inset-[0_0_70.22%_0]" data-name="Vector">
                                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5375 10.1253">
                                    <path d={svgPaths.p6b4edf0} fill="var(--fill-0, #A435F0)" id="Vector" />
                                  </svg>
                                </div>
                                <div className="absolute inset-[42.28%_0_0_0]" data-name="Vector">
                                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5375 19.624">
                                    <path d={svgPaths.p1f7abe00} fill="var(--fill-0, #2A2B3F)" id="Vector" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="flex-[1_0_0] font-['Udemy_Sans_Web:Bold',sans-serif] leading-[1.2] min-h-px min-w-px not-italic relative text-[#2a2b3f] text-[24px]">Admin tools</p>
                      </div>
                    </div>
                  </div>
                  <div aria-hidden="true" className="absolute border-[#d1d2e0] border-b border-solid inset-0 pointer-events-none" />
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip pt-[16px] relative shrink-0 w-full" data-name="menu-tiles">
                  <MenuTile>
                    <button className="bg-[#f6f7f9] cursor-pointer relative shrink-0 w-full" data-name="side-menu-item">
                      <div aria-hidden="true" className="absolute border-[#a435f0] border-l-5 border-solid inset-0 pointer-events-none" />
                      <Wrapper5>
                        <div className="relative shrink-0 size-[24px]" data-name="icon">
                          <div className="absolute inset-[27.08%_14.58%]" data-name="Vector">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 11">
                              <path d={svgPaths.p36c58a80} fill="var(--fill-0, #2A2B3F)" id="Vector" />
                            </svg>
                          </div>
                        </div>
                        <LabelText text="Overview" />
                        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start shrink-0" data-name="expand-icon" />
                      </Wrapper5>
                    </button>
                  </MenuTile>
                  <button className="bg-white cursor-pointer relative shrink-0 w-full" data-name="menu-tile-02">
                    <div className="content-stretch flex flex-col items-start relative w-full">
                      <div className="content-stretch cursor-pointer flex flex-col items-start py-[4px] relative shrink-0 w-[312px]" data-name="menu-container" role="button" tabIndex="0">
                        <SideMenuItem>
                          <div className="relative shrink-0 size-[24px]" data-name="icon">
                            <div className="absolute inset-[19.54%_7.49%_19.56%_7.5%]" data-name="Vector">
                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.4035 14.6155">
                                <path d={svgPaths.p3cb687f0} fill="var(--fill-0, #2A2B3F)" id="Vector" />
                              </svg>
                            </div>
                          </div>
                          <LabelText text="Manage users" />
                          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="expand-icon">
                            <div className="col-1 ml-0 mt-0 relative row-1 size-[24px]" data-name="icon">
                              <div className="absolute inset-[37.42%_27.74%]" data-name="Vector">
                                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6839 6.0365">
                                  <path d={svgPaths.p318b3900} fill="var(--fill-0, #2A2B3F)" id="Vector" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </SideMenuItem>
                      </div>
                    </div>
                  </button>
                  <MenuTile1>
                    <SideMenuItem>
                      <div className="relative shrink-0 size-[24px]" data-name="icon">
                        <div className="absolute inset-[18.75%]" data-name="Vector">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
                            <path d={svgPaths.p19f36200} fill="var(--fill-0, #2A2B3F)" id="Vector" />
                          </svg>
                        </div>
                      </div>
                      <LabelText text="Insights and reporting" />
                      <ExpandIcon />
                    </SideMenuItem>
                    <SideMenuSubItemBlock>
                      <SubMenuItem>
                        <LabelText1 text="Skills insights" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="User adoption funnel" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="User activity" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="Course insights" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="Path insights" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="Badge insights" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative" data-name="label">
                          <div className="flex flex-col font-['Udemy_Sans_Web:light',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#2a2b3f] text-[16px] text-ellipsis text-left whitespace-nowrap">
                            <p className="leading-[1.6] overflow-hidden">Pro insights</p>
                          </div>
                          <Wrapper1 additionalClassNames="bg-[#e9eaf2]">
                            <TrendingFlame />
                            <div className="flex flex-col font-['Udemy_Sans_Web:bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-left text-white tracking-[0.2004px] whitespace-nowrap">
                              <p className="leading-[1.2]">Pro</p>
                            </div>
                          </Wrapper1>
                        </div>
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="Ratings and reviews" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="Learner feedback" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="Data export reports" />
                      </SubMenuItem>
                    </SideMenuSubItemBlock>
                  </MenuTile1>
                  <MenuTile1>
                    <SideMenuItem>
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="icon">
                        <div className="absolute inset-[14.58%_10.42%]" data-name="Vector">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 17">
                            <path d={svgPaths.p36958600} fill="var(--fill-0, #2A2B3F)" id="Vector" />
                          </svg>
                        </div>
                      </div>
                      <LabelText text="Manage courses" />
                      <ExpandIcon />
                    </SideMenuItem>
                    <SideMenuSubItemBlock>
                      <SubMenuItem>
                        <LabelText1 text="Custom courses" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="Imported courses" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="Course updates" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="Custom categories" />
                      </SubMenuItem>
                    </SideMenuSubItemBlock>
                  </MenuTile1>
                  <MenuTile1>
                    <SideMenuItem>
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="icon">
                        <div className="absolute inset-[10.42%_14.58%]" data-name="Vector">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 19">
                            <path d={svgPaths.p339af200} fill="var(--fill-0, #2A2B3F)" id="Vector" />
                          </svg>
                        </div>
                      </div>
                      <LabelText text="Assigned learning" />
                      <ExpandIcon />
                    </SideMenuItem>
                    <SideMenuSubItemBlock>
                      <SubMenuItem>
                        <Wrapper4>{`Assignments `}</Wrapper4>
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="Auto-assign rules" />
                      </SubMenuItem>
                    </SideMenuSubItemBlock>
                  </MenuTile1>
                  <MenuTile1>
                    <SideMenuItem>
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="icon">
                        <div className="absolute inset-[14.38%_14.43%_14.43%_14.38%]" data-name="Vector">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.0865 17.0865">
                            <path d={svgPaths.p29e38600} fill="var(--fill-0, #2A2B3F)" id="Vector" />
                          </svg>
                        </div>
                      </div>
                      <LabelText text="Settings" />
                      <ExpandIcon />
                    </SideMenuItem>
                    <SideMenuSubItemBlock>
                      <SubMenuItem>
                        <LabelText1 text="Customize appearance" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="Email domain access" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="Single sign-on (SSO)" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="Provisioning (SCIM_" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="API" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="Integrations" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="LMS/LXP integrations" />
                      </SubMenuItem>
                      <SubMenuItem>
                        <LabelText1 text="Custom error message" />
                      </SubMenuItem>
                    </SideMenuSubItemBlock>
                  </MenuTile1>
                  <MenuTile>
                    <SideMenuItem>
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="icon">
                        <div className="absolute inset-[10.42%]" data-name="Vector">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
                            <path d={svgPaths.p138d0980} fill="var(--fill-0, #2A2B3F)" id="Vector" />
                          </svg>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="label">
                        <p className="font-['Udemy_Sans_Web:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#2a2b3f] text-[16px] whitespace-nowrap">Ressources</p>
                      </div>
                      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start shrink-0" data-name="expand-icon" />
                    </SideMenuItem>
                  </MenuTile>
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="absolute border-[#d1d2e0] border-r border-solid inset-0 pointer-events-none" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col h-[1290px] items-start min-h-px min-w-px pb-[96px] pt-[24px] relative" data-name="Main">
            <div className="h-[1266px] relative shrink-0 w-full" data-name="Container">
              <div className="content-stretch flex flex-col gap-[24px] items-start px-[24px] relative size-full">
                <div className="content-stretch flex flex-col items-start pb-[16px] relative shrink-0 w-full" data-name="Container">
                  <div className="flex flex-col font-['Udemy_Sans_Web:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2f31] text-[32px] w-full">
                    <p className="leading-[38.4px]">Welcome to your overview, Lawanya!</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Container">
                  <div className="content-stretch flex gap-[24px] h-[399px] items-start relative shrink-0 w-full" data-name="Container">
                    <div className="bg-white content-stretch flex flex-col h-[399px] items-start max-w-[1080px] min-w-[120px] pb-[1.01px] pt-px px-px relative rounded-[16px] shrink-0 w-[504px]" data-name="Background+Border">
                      <div aria-hidden="true" className="absolute border border-[#d1d7dc] border-solid inset-0 pointer-events-none rounded-[16px]" />
                      <Container1 additionalClassNames="mb-[-0.01px]">
                        <div className="content-stretch flex h-[21.6px] items-start relative shrink-0 w-full" data-name="Container">
                          <HeadingText text="Manage users successfully" />
                        </div>
                        <HeadingText1 text="Set your account up for success by inviting users and managing licenses and groups to help increase adoption." additionalClassNames="w-[417px]" />
                      </Container1>
                      <Container2 additionalClassNames="mb-[-0.01px] w-[478px]">
                        <div className="content-stretch flex flex-col gap-[24px] h-[214px] items-start relative shrink-0 w-[454px]" data-name="Container">
                          <div className="content-stretch flex flex-col gap-[0.45px] items-start relative shrink-0 w-full" data-name="Container">
                            <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2f31] text-[16px] whitespace-nowrap">
                              <p className="leading-[22.4px]">6% of available licenses used</p>
                            </div>
                            <div className="bg-[#d1d7dc] content-stretch flex flex-col h-[8px] items-start justify-center overflow-clip relative shrink-0 w-full" data-name="Background">
                              <div className="bg-[#5022c3] flex-[1_0_0] min-h-px min-w-px w-full" data-name="6% of available licenses used" />
                            </div>
                          </div>
                          <div className="content-stretch flex h-[119px] items-start justify-between relative shrink-0 w-full" data-name="Container">
                            <Background>
                              <div className="content-stretch flex flex-col gap-[7.55px] items-start relative shrink-0 w-full" data-name="Container">
                                <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
                                  <div className="content-stretch flex flex-col h-[20px] items-start pr-[4px] relative shrink-0 w-[24px]" data-name="SVG:margin">
                                    <Svg />
                                  </div>
                                  <Container text="2,254 pending" text1="invitations" additionalClassNames="pr-[71.6px] self-stretch" />
                                </div>
                                <Text text="Review pending invites" />
                              </div>
                            </Background>
                            <Background>
                              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                                <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
                                  <div className="content-stretch flex flex-col h-[20px] items-start pr-[4px] relative shrink-0 w-[24px]" data-name="SVG:margin">
                                    <Svg />
                                  </div>
                                  <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[22.4px] not-italic relative shrink-0 text-[#2d2f31] text-[16px] whitespace-nowrap">
                                    <p className="mb-0">999+ remaining</p>
                                    <p>licenses</p>
                                  </div>
                                </div>
                                <div className="content-stretch flex h-[34px] items-start relative shrink-0 w-full" data-name="Container">
                                  <div className="content-stretch flex flex-col items-start justify-end relative self-stretch shrink-0" data-name="Container">
                                    <div className="content-stretch flex h-[34px] items-center justify-center max-w-[154.02999877929688px] min-w-[80px] px-[13px] py-[8.6px] relative shrink-0" data-name="Button">
                                      <div aria-hidden="true" className="absolute border border-[#2d2f31] border-solid inset-0 pointer-events-none" />
                                      <ContainerText text="Invite new users" />
                                      <div className="content-stretch flex flex-col h-[16px] items-start pl-[4px] relative shrink-0 w-[20px]" data-name="SVG:margin">
                                        <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[16px]" data-name="SVG">
                                          <Frame />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </Background>
                          </div>
                        </div>
                        <ButtonText text="Manage users" additionalClassNames="w-[454px]" />
                      </Container2>
                    </div>
                    <div className="bg-white h-[399px] relative rounded-[16px] shrink-0 w-[264px]" data-name="Container">
                      <div aria-hidden="true" className="absolute border-[#d1d2e0] border-[0.556px] border-solid inset-0 pointer-events-none rounded-[16px]" />
                      <div className="absolute content-stretch flex flex-col h-[359px] items-start justify-between left-[16px] top-[20px] w-[231px]" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="License Info">
                          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="License Summary">
                            <Helper1 text="License Summary" text1="Base license allocation" />
                            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0">
                                <div className="content-stretch flex gap-[4px] items-end relative shrink-0 w-[214.896px]" data-name="License Count">
                                  <p className="font-['Udemy_Sans_Web:medium',sans-serif] leading-[1.1] not-italic relative shrink-0 text-[#2a2b3f] text-[32px] whitespace-nowrap">2,500</p>
                                  <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px pb-[2px] relative" data-name="Paragraph">
                                    <p className="font-['Udemy_Sans_Web:light',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#595c73] text-[14px] w-[86px]">/ 3000 seats</p>
                                  </div>
                                </div>
                                <p className="font-['Udemy_Sans_Web:Regular',sans-serif] leading-[1.1] not-italic overflow-hidden relative shrink-0 text-[#595c73] text-[10px] text-ellipsis text-right whitespace-nowrap">Available : 500</p>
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
                            <Separator className="relative shrink-0 w-[231px]" label="Base licenses" />
                            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="License Types">
                              <div className="content-stretch flex items-end justify-between relative shrink-0 w-[230.885px]" data-name="Container">
                                <TextText text="Enterprise" additionalClassNames="w-[66.12px]" />
                                <TextText1 text="200 seats left" />
                              </div>
                              <div className="content-stretch flex h-[20.998px] items-end justify-between relative shrink-0 w-[230.885px]" data-name="Container">
                                <TextText text="AI Readiness" additionalClassNames="w-[82.726px]" />
                                <TextText2 text="150 seats left" />
                              </div>
                              <div className="content-stretch flex h-[20.998px] items-end justify-between relative shrink-0 w-[230.885px]" data-name="Container">
                                <TextText text="AI Growth" additionalClassNames="w-[63.507px]" />
                                <TextText1 text="150 seats left" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <ButtonText text="Manage licenses" additionalClassNames="w-full" />
                      </div>
                    </div>
                    <div className="bg-white h-[399px] relative rounded-[16px] shrink-0 w-[264px]" data-name="Container">
                      <div aria-hidden="true" className="absolute border-[#d1d2e0] border-[0.556px] border-solid inset-0 pointer-events-none rounded-[16px]" />
                      <div className="absolute content-stretch flex flex-col h-[361px] items-start justify-between left-[16px] top-[20px] w-[231px]" data-name="Container">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="License Info">
                          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="License Summary">
                            <Helper1 text="Add on usage" text1="Tracked by unique users accessing each add-on" />
                            <div className="bg-[#fff6e5] relative rounded-[4px] shrink-0 w-full">
                              <div className="content-stretch flex flex-col items-start p-[8px] relative w-full">
                                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[217px]">
                                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[227px]">
                                    <div className="content-stretch flex gap-[4px] items-end relative shrink-0 w-[214.896px]" data-name="License Count">
                                      <p className="font-['Udemy_Sans_Web:medium',sans-serif] leading-[1.1] not-italic relative shrink-0 text-[#c4710d] text-[24px] whitespace-nowrap">480</p>
                                      <div className="content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px pb-[2px] relative" data-name="Paragraph">
                                        <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] h-[24px] justify-end leading-[0] not-italic relative shrink-0 text-[#2a2b3f] text-[12px] w-[86px]">
                                          <p className="leading-[1.4]">/ 500 seats</p>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="content-stretch flex gap-[4px] items-start relative shrink-0">
                                      <div className="relative shrink-0 size-[16px]" data-name="warning">
                                        <div className="absolute inset-[15.42%_10.52%]" data-name="Vector">
                                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.6342 11.064">
                                            <path d={svgPaths.p1d2f8df0} fill="var(--fill-0, #C4710D)" id="Vector" />
                                          </svg>
                                        </div>
                                      </div>
                                      <div className="content-stretch flex flex-col gap-[4px] items-start justify-center not-italic relative shrink-0 text-[12px] text-ellipsis">
                                        <p className="font-['Udemy_Sans_Web:bold',sans-serif] leading-[1.2] overflow-hidden relative shrink-0 text-[#c4710d] tracking-[0.2004px] w-[192px]">Roleplay(Enh..) usage limit</p>
                                        <p className="font-['Udemy_Sans_Web:Regular',sans-serif] h-[51px] leading-[0] overflow-hidden relative shrink-0 text-[#2a2b3f] w-[192px]">
                                          <span className="leading-[1.4]">{`We’re not enforcing limits yet, but we recommend purchasing additional seats. `}</span>
                                          <span className="[text-decoration-skip-ink:none] decoration-solid leading-[1.4] text-[#c4710d] underline">Learn more</span>
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <Separator className="relative shrink-0 w-[231px]" label="All Add ons" />
                            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="License Types">
                              <div className="content-stretch flex h-[20.998px] items-end justify-between relative shrink-0 w-[230.885px]" data-name="Container">
                                <TextText text="Roleplay (Pre..)" additionalClassNames="w-[82.726px]" />
                                <TextText2 text="100/500" />
                              </div>
                              <div className="content-stretch flex h-[20.998px] items-end justify-between relative shrink-0 w-[230.885px]" data-name="Container">
                                <TextText text="GwG" additionalClassNames="w-[63.507px]" />
                                <TextText1 text="100/500" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <ButtonText text="View usage" additionalClassNames="w-full" />
                      </div>
                    </div>
                  </div>
                  <div className="h-[312px] relative rounded-[16px] shrink-0 w-[1080px]" data-name="learner progress">
                    <div className="absolute contents left-0 top-[-0.29px]" data-name="Container">
                      <div className="absolute bg-white border border-[#d1d2e0] border-solid h-[312px] left-0 rounded-[16px] top-[-0.29px] w-[1080px]" data-name="Progress section background" />
                    </div>
                    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[24px] top-[24px] w-[519px]" data-name="Container">
                      <div className="content-stretch flex items-center relative shrink-0" data-name="Learning target progress">
                        <div className="flex flex-col font-['Udemy_Sans_Web:medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2a2b3f] text-[18px] whitespace-nowrap">
                          <p className="leading-[1.2]">Learning target progress</p>
                        </div>
                      </div>
                      <div className="flex flex-col font-['Udemy_Sans_Web:light',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2a2b3f] text-[14px] w-[min-content]">
                        <p className="leading-[1.6]">{`You have set a learning target of 12-hours to be completed by Dec 31st, 2024. `}</p>
                      </div>
                    </div>
                    <div className="absolute contents left-[24px] top-[104px]" data-name="Container">
                      <div className="absolute left-[24px] overflow-clip size-[120px] top-[113px]" data-name="SpotIllustrations">
                        <div className="absolute inset-0" data-name="professional-growth-achievement">
                          <img alt="" className="absolute block max-w-none size-full" height="120" src={imgProfessionalGrowthAchievement} width="120" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex gap-[24px] items-center left-[169px] top-[104px]" data-name="Container">
                        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Container">
                          <div className="col-1 content-stretch flex flex-col gap-[16px] items-start ml-0 mt-0 relative row-1 w-[245px]" data-name="Container">
                            <div className="content-stretch flex flex-col gap-[4px] items-start leading-[0] relative shrink-0 w-full" data-name="Less than 50% progress">
                              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Percentage of users">
                                <PercentageInfoText text="63%" />
                              </div>
                              <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center min-w-full not-italic relative shrink-0 text-[#595c73] text-[12px] w-[min-content]">
                                <p className="leading-[1.4]">of users have recorded less than 6 hours of learning activity against their target</p>
                              </div>
                            </div>
                            <GenericRibbonText text="Less than 50% progress" />
                          </div>
                        </div>
                        <Container31Helper />
                        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="More than 50% Container">
                          <div className="col-1 content-stretch flex flex-col gap-[16px] items-start ml-0 mt-0 relative row-1 w-[245px]" data-name="More than 50% Container">
                            <div className="content-stretch flex flex-col gap-[4px] items-start leading-[0] relative shrink-0 w-full" data-name="More than 50% completion">
                              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Percentage of users">
                                <PercentageInfoText text="12%" />
                              </div>
                              <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center min-w-full not-italic relative shrink-0 text-[#595c73] text-[12px] w-[min-content]">
                                <p className="leading-[1.4]">of users have recorded more than 6 hours of learning activity against their target</p>
                              </div>
                            </div>
                            <GenericRibbonText text="More than 50% completion" />
                          </div>
                        </div>
                        <Container31Helper />
                        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="100% completion Container">
                          <div className="col-1 content-stretch flex flex-col gap-[16px] items-start ml-0 mt-0 relative row-1 w-[245px]" data-name="100% completion Container">
                            <div className="content-stretch flex flex-col gap-[4px] items-start leading-[0] relative shrink-0 w-full" data-name="100% completion summary">
                              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Percentage of users">
                                <PercentageInfoText text="25%" />
                              </div>
                              <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center min-w-full not-italic relative shrink-0 text-[#595c73] text-[12px] w-[min-content]">
                                <p className="leading-[1.4]">of users have recorded 12 hours or more of learning activity</p>
                              </div>
                            </div>
                            <Wrapper1 additionalClassNames="bg-[#bbe7d3]">
                              <TrendingFlame />
                              <div className="flex flex-col font-['Udemy_Sans_Web:bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#123825] text-[12px] tracking-[0.2004px] whitespace-nowrap">
                                <p className="leading-[1.2]">100% completion</p>
                              </div>
                            </Wrapper1>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute left-[952px] rounded-[4px] top-[253.71px]" data-name="Button">
                      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                        <div className="content-stretch flex gap-[4px] items-center justify-center px-[4px] py-[8.5px] relative">
                          <div className="flex flex-col font-['Udemy_Sans_Web:bold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#6d28d2] text-[0px] text-ellipsis whitespace-nowrap">
                            <p className="[text-decoration-skip-ink:none] decoration-solid font-['Udemy_Sans_Web:Regular',sans-serif] leading-[1.2] overflow-hidden text-[14px] underline">View all activity</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex gap-[8px] items-center left-[169px] top-[267px]" data-name="tip">
                      <div className="relative shrink-0 size-[16px]" data-name="Pulse">
                        <div className="absolute inset-[20.29%_6.29%]" data-name="Vector">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9872 9.50633">
                            <path d={svgPaths.p3f4ac900} fill="var(--fill-0, #595C73)" id="Vector" />
                          </svg>
                        </div>
                      </div>
                      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#595c73] text-[12px] w-[402px]">
                        <p className="leading-[1.4]">0.2% of users have not recorded any learning activity yet</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[356.8px] items-start justify-center relative shrink-0 w-full" data-name="Container">
                    <div className="bg-white flex-[1_0_0] max-w-[1080px] min-h-px min-w-px relative rounded-[16px] self-stretch" data-name="Background+Border">
                      <div aria-hidden="true" className="absolute border border-[#d1d7dc] border-solid inset-0 pointer-events-none rounded-[16px]" />
                      <div className="content-stretch flex flex-col items-start max-w-[inherit] p-px relative size-full">
                        <div className="relative shrink-0 w-full" data-name="Container">
                          <div className="content-stretch flex flex-col gap-[8px] items-start p-[24px] relative w-full">
                            <div className="content-stretch flex h-[34px] items-start justify-between min-h-[34px] relative shrink-0 w-full" data-name="Container">
                              <div className="content-stretch flex flex-col items-start max-w-[648px] relative self-stretch shrink-0" data-name="Heading 2">
                                <div className="flex flex-col font-['Udemy_Sans_Web:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2f31] text-[18px] whitespace-nowrap">
                                  <p className="leading-[21.6px]">Take a deep dive into learner insights</p>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-wrap gap-[0px_8px] items-start justify-end relative self-stretch shrink-0" data-name="Container">
                                <div className="content-stretch flex flex-col h-full items-start justify-end relative shrink-0" data-name="Link">
                                  <div className="content-stretch flex h-[34px] items-center justify-center max-w-[193.27000427246094px] min-w-[80px] px-[13px] py-[5px] relative shrink-0" data-name="Button">
                                    <div aria-hidden="true" className="absolute border border-[#2d2f31] border-solid inset-0 pointer-events-none" />
                                    <Svg1 />
                                    <div className="content-stretch flex flex-col items-start pl-[4px] relative shrink-0" data-name="Margin">
                                      <ContainerText text="User adoption funnel" />
                                    </div>
                                  </div>
                                </div>
                                <div className="content-stretch flex flex-col h-full items-start justify-end relative shrink-0" data-name="Link">
                                  <div className="content-stretch flex h-[34px] items-center justify-center max-w-[158.1300048828125px] min-w-[80px] px-[13px] py-[5px] relative shrink-0" data-name="Button">
                                    <div aria-hidden="true" className="absolute border border-[#2d2f31] border-solid inset-0 pointer-events-none" />
                                    <Svg1 />
                                    <div className="content-stretch flex flex-col items-start pl-[4px] relative shrink-0" data-name="Margin">
                                      <ContainerText text="Course insights" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <HeadingText1 text="Discover the impact of Udemy Business with insights and reporting." additionalClassNames="w-full" />
                          </div>
                        </div>
                        <Container2 additionalClassNames="w-full">
                          <div className="content-stretch flex h-[219px] items-start justify-between relative shrink-0 w-full" data-name="Container">
                            <div className="content-stretch flex flex-col items-end justify-between min-w-[515px] pr-[48px] relative self-stretch shrink-0" data-name="Container">
                              <div className="content-stretch flex gap-[24px] items-end relative shrink-0 w-full" data-name="Container">
                                <div className="content-stretch flex flex-col h-[180px] items-start max-w-[467px] overflow-clip relative shrink-0" data-name="learner_insights.svg">
                                  <div className="content-stretch flex flex-col h-[180px] items-center justify-center overflow-clip py-[0.004px] relative shrink-0 w-[149.57px]" data-name="learner_insights.svg fill">
                                    <div className="h-[179.991px] overflow-clip relative shrink-0 w-[149.57px]" data-name="learner_insights.svg">
                                      <div className="absolute contents inset-[0_0.33%_0_0]" data-name="Mask group">
                                        <div className="absolute contents inset-[-0.52%_0.33%_-81.31%_0]" data-name="Group">
                                          <div className="absolute inset-[-0.52%_0.33%_-81.31%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.94px] mask-size-[149.072px_179.991px]" data-name="Vector" style={{ maskImage: `url('${imgVector}')` }}>
                                            <img alt="" className="absolute block max-w-none size-full" height="327.29" src={imgVector1} width="149.072" />
                                          </div>
                                        </div>
                                      </div>
                                      <div className="absolute inset-[84.05%_89.66%_0_0]" data-name="Vector">
                                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.4593 28.7102">
                                          <path d={svgPaths.p2faca3f0} fill="var(--fill-0, white)" id="Vector" />
                                        </svg>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative" data-name="Container">
                                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                                      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6a6f73] text-[16px] w-full">
                                        <p className="leading-[22.4px]">in last 30 days</p>
                                      </div>
                                    </div>
                                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                                      <div className="flex flex-col font-['Udemy_Sans_Web:Bold','Noto_Sans:Bold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#2d2f31] text-[0px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 700" }}>
                                        <p className="text-[16px]">
                                          <span className="font-['Udemy_Sans_Web:Bold','Noto_Sans:Bold',sans-serif] leading-[22.4px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 700" }}>{`<0.1%`}</span>
                                          <span className="font-['Udemy_Sans_Web:Regular','Noto_Sans:Bold',sans-serif] leading-[22.4px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 700" }}>{` active users`}</span>
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="bg-[#f7f9fa] relative shrink-0 w-full" data-name="Background">
                                    <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative w-full">
                                      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
                                        <div className="content-stretch flex flex-col h-[20px] items-start pr-[4px] relative shrink-0 w-[24px]" data-name="SVG:margin">
                                          <Svg />
                                        </div>
                                        <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2f31] text-[16px] whitespace-nowrap">
                                          <p className="leading-[22.4px]">13891 inactive users</p>
                                        </div>
                                      </div>
                                      <div className="content-stretch flex items-center justify-center max-w-[293.42999267578125px] min-w-[80px] px-[13px] py-[5px] relative shrink-0" data-name="Link">
                                        <div aria-hidden="true" className="absolute border border-[#2d2f31] border-solid inset-0 pointer-events-none" />
                                        <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Container">
                                          <div className="flex flex-col font-['Udemy_Sans_Web:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2f31] text-[14px] whitespace-nowrap">
                                            <p className="leading-[16.8px]">Engagement best practices</p>
                                          </div>
                                        </div>
                                        <div className="content-stretch flex flex-col h-[24px] items-start pl-[4px] relative shrink-0 w-[28px]" data-name="SVG:margin">
                                          <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-name="SVG">
                                            <div className="flex-[1_0_0] min-h-px min-w-px relative w-[24px]" data-name="Frame">
                                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                                                <g id="icon-download-file">
                                                  <path d={svgPaths.p324e18f0} fill="var(--fill-0, black)" id="Vector" />
                                                </g>
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0" data-name="Margin">
                                <Text text="View user activity" additionalClassNames="flex-col" />
                              </div>
                            </div>
                            <div className="flex-[1_0_0] min-h-px min-w-[309px] relative self-stretch" data-name="VerticalBorder">
                              <div aria-hidden="true" className="absolute border-[#d1d7dc] border-l border-solid inset-0 pointer-events-none" />
                              <div className="flex flex-col items-end min-w-[inherit] size-full">
                                <div className="content-stretch flex flex-col items-end justify-between min-w-[inherit] pl-[49px] relative size-full">
                                  <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
                                    <div className="content-stretch flex flex-col gap-[4.4px] items-start relative shrink-0 w-full" data-name="Container">
                                      <Text2 text="your industry" />
                                      <HeadingText2 text="Python" />
                                      <div className="h-[17px] relative shrink-0 w-full" data-name="Container">
                                        <div className="flex flex-row justify-center size-full">
                                          <div className="content-stretch flex items-start justify-center pr-[410.05px] relative size-full">
                                            <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative self-stretch" data-name="Container">
                                              <div className="bg-[#5022c3] flex-[1_0_0] h-[12px] min-h-px min-w-px" data-name="Bar representing the consumption for topic Python" />
                                              <MarginText text="3.6%" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="content-stretch flex flex-col gap-[4.4px] items-start relative shrink-0 w-full" data-name="Container">
                                      <Text2 text="your organization" />
                                      <HeadingText2 text="Java" />
                                      <div className="content-stretch flex h-[17px] items-start justify-center relative shrink-0 w-full" data-name="Container">
                                        <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative self-stretch" data-name="Container">
                                          <div className="bg-[#5022c3] flex-[1_0_0] h-[12px] min-h-px min-w-px" data-name="Bar representing the consumption for topic Java" />
                                          <MarginText text="77.2%" />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0" data-name="Margin">
                                    <Text text="View all popular skills" additionalClassNames="flex-col" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Container2>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#f7f9fa] content-stretch flex flex-col h-[295px] items-start max-w-[1080px] min-w-[120px] p-px relative rounded-[16px] shrink-0 w-[1079px]" data-name="Background+Border">
                    <div aria-hidden="true" className="absolute border border-[#d1d7dc] border-solid inset-0 pointer-events-none rounded-[16px]" />
                    <div className="relative shrink-0 w-full" data-name="Container">
                      <div className="content-stretch flex flex-col items-start pb-[25.31px] pt-[24px] px-[24px] relative w-full">
                        <div className="content-stretch flex h-[21.6px] items-start relative shrink-0 w-full" data-name="Container">
                          <Wrapper3>{`Review your learners' feedback`}</Wrapper3>
                        </div>
                      </div>
                    </div>
                    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Container">
                      <div className="flex flex-col justify-center size-full">
                        <div className="content-stretch flex flex-col items-start justify-center pb-[24px] px-[24px] relative size-full">
                          <div className="content-stretch flex flex-col h-[204px] items-start pb-[0.002px] relative shrink-0 w-full" data-name="Container">
                            <div className="content-stretch flex items-center mb-[-0.002px] relative shrink-0 w-full" data-name="Container">
                              <div className="content-stretch flex flex-col h-[204px] items-start min-w-[232px] pr-[32px] relative shrink-0" data-name="Margin">
                                <div className="content-stretch flex flex-col h-[204px] items-start justify-center min-w-[200px] relative shrink-0" data-name="Container">
                                  <div className="flex-[1_0_0] max-w-[200px] min-h-px min-w-px relative w-[200px]" data-name="learner_feedback_png.png">
                                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                      <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgLearnerFeedbackPngPng} />
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[429px]" data-name="Container">
                                <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Container">
                                  <div className="flex flex-col font-['Udemy_Sans_Web:light',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#2d2f31] text-[16px] w-[min-content]">
                                    <p className="leading-[1.6]">Understand how helpful Udemy Business is to your learners with regular survey check-ins.</p>
                                  </div>
                                  <div className="bg-[#bbe7d3] h-[29px] relative rounded-[3.5px] shrink-0 w-[53px]" data-name="Container">
                                    <div className="absolute content-stretch flex h-[15px] items-start left-[8px] top-[7.87px] w-[36px]" data-name="Text">
                                      <p className="font-['Udemy_Sans_Web:Bold',sans-serif] leading-[14.4px] not-italic relative shrink-0 text-[#206241] text-[12px] whitespace-nowrap">Active</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="absolute content-stretch flex flex-col items-start left-[865px] top-[173.37px] w-[152px]" data-name="Container">
                              <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Link">
                                <div className="flex flex-[1_0_0] flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#5022c3] text-[15.875px]">
                                  <p className="[text-decoration-skip-ink:none] decoration-solid leading-[22.4px] underline">View check-in results</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start max-w-[864px] relative shrink-0 w-full" data-name="Heading 1">
                    <div className="flex flex-col font-['Suisse_Works:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2f31] text-[24px] w-full">
                      <p className="leading-[28.8px]">Drive skills further</p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
                    <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2f31] text-[16px] whitespace-nowrap">
                      <p className="leading-[22.4px]">{`Encourage learning by finding the right content, exploring learning paths, sharing content and tracking progress. `}</p>
                    </div>
                    <Text text="Learn more" />
                  </div>
                  <div className="content-stretch flex h-[288.09px] items-start justify-center relative shrink-0 w-full" data-name="Container">
                    <div className="bg-white flex-[1_0_0] max-w-[1080px] min-h-px min-w-px relative self-stretch" data-name="Background+Border">
                      <div aria-hidden="true" className="absolute border border-[#d1d7dc] border-solid inset-0 pointer-events-none" />
                      <div className="content-stretch flex flex-col items-start max-w-[inherit] p-px relative size-full">
                        <Container1>
                          <div className="content-stretch flex h-[21.6px] items-start relative shrink-0 w-full" data-name="Container">
                            <HeadingText text="Learning paths" />
                          </div>
                          <div className="h-[23px] max-w-[600px] shrink-0 w-full" data-name="Heading 3" />
                        </Container1>
                        <Container2 additionalClassNames="w-full">
                          <div className="content-stretch flex h-[161.6px] items-start justify-between relative shrink-0 w-full" data-name="Container">
                            <div className="content-stretch flex gap-[32px] items-start relative self-stretch shrink-0 w-[586px]" data-name="Container">
                              <Container3>
                                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                                  <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                                    <div className="content-stretch flex flex-col items-start max-w-[245px] overflow-clip relative shrink-0 size-[20px]" data-name="Vector.svg">
                                      <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[20px]" data-name="Vector.svg fill">
                                        <Wrapper7>
                                          <g clipPath="url(#clip0_481_4552)" id="Vector.svg">
                                            <path d={svgPaths.p3d94a400} fill="var(--fill-0, #1C1D1F)" id="Vector" />
                                          </g>
                                          <defs>
                                            <clipPath id="clip0_481_4552">
                                              <rect fill="white" height="20" width="20" />
                                            </clipPath>
                                          </defs>
                                        </Wrapper7>
                                      </div>
                                    </div>
                                    <HeadingText text="Explore and create" />
                                  </div>
                                  <Heading text="Find or create a learning program" text1="to focus on priority topics" />
                                </div>
                                <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-name="Container">
                                  <Text text="Explore learning paths" />
                                </div>
                              </Container3>
                              <Container3>
                                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                                  <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                                    <div className="content-stretch flex flex-col items-start max-w-[245px] overflow-clip relative shrink-0 size-[20px]" data-name="Track.svg">
                                      <div className="content-stretch flex flex-col items-center justify-center overflow-clip py-[3.913px] relative shrink-0 size-[20px]" data-name="Track.svg fill">
                                        <div className="h-[12.174px] relative shrink-0 w-[20px]" data-name="Track.svg">
                                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 12.1739">
                                            <g clipPath="url(#clip0_481_4522)" id="Track.svg">
                                              <path d={svgPaths.p331fd800} fill="var(--fill-0, #1C1D1F)" id="Vector" />
                                            </g>
                                            <defs>
                                              <clipPath id="clip0_481_4522">
                                                <rect fill="white" height="12.1739" width="20" />
                                              </clipPath>
                                            </defs>
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                    <HeadingText text="Track" />
                                  </div>
                                  <Heading text="Track learning path engagement" text1="and progress" />
                                </div>
                                <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-name="Container">
                                  <Text text="View path insights" />
                                </div>
                              </Container3>
                            </div>
                            <div className="bg-[#f7f9fa] min-w-[412px] relative self-stretch shrink-0 w-[412px]" data-name="Background">
                              <div className="content-stretch flex flex-col items-start justify-between min-w-[inherit] p-[16px] relative size-full">
                                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                                  <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                                    <div className="content-stretch flex flex-col items-start max-w-[380px] overflow-clip relative shrink-0 size-[20px]" data-name="lightbulb.svg">
                                      <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[20px]" data-name="lightbulb.svg fill">
                                        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="lightbulb.svg">
                                          <div className="absolute contents inset-0" data-name="Clip path group">
                                            <div className="absolute inset-[4.17%_4.17%_4.16%_4.16%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.832px_-0.834px] mask-size-[20px_20px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
                                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 18.3333">
                                                <g id="Group">
                                                  <path d={svgPaths.p22426d40} fill="var(--fill-0, #1C1D1F)" id="Vector" />
                                                </g>
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
                                      <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[0] max-h-[22.399999618530273px] not-italic relative shrink-0 text-[#2d2f31] text-[16px] whitespace-nowrap">
                                        <p className="leading-[22.4px]">Most enrolled learning path</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                                    <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2f31] text-[14px] w-full">
                                      <p className="leading-[19.6px]">in last 30 days</p>
                                    </div>
                                  </div>
                                  <div className="content-stretch flex flex-col items-start max-w-[600px] pb-[1.4px] pt-[8.5px] relative shrink-0 w-full" data-name="Heading 2">
                                    <div className="content-stretch flex items-start py-[0.65px] relative shrink-0" data-name="Link">
                                      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#5022c3] text-[16px] whitespace-nowrap">
                                        <p className="leading-[19.2px]">{`GenAI: LLM Deployment & Scalability`}</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-name="Margin">
                                  <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
                                    <div className="content-stretch flex flex-col items-start justify-end relative shrink-0" data-name="Container">
                                      <div className="content-stretch flex h-[40px] items-center justify-center max-w-[84.93000030517578px] min-w-[80px] px-[13px] py-[11.6px] relative shrink-0" data-name="Button">
                                        <div aria-hidden="true" className="absolute border border-[#2d2f31] border-solid inset-0 pointer-events-none" />
                                        <ContainerText text="Share" />
                                        <div className="content-stretch flex flex-col h-[16px] items-start pl-[4px] relative shrink-0 w-[20px]" data-name="SVG:margin">
                                          <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[16px]" data-name="SVG">
                                            <Frame />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Container2>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[272.88px] items-start justify-center relative shrink-0 w-full" data-name="Container">
                    <div className="bg-white flex-[1_0_0] max-w-[1080px] min-h-px min-w-px relative self-stretch" data-name="Background+Border">
                      <div aria-hidden="true" className="absolute border border-[#d1d7dc] border-solid inset-0 pointer-events-none" />
                      <div className="content-stretch flex flex-col items-start max-w-[inherit] pb-[1.01px] pt-px px-px relative size-full">
                        <div className="mb-[-0.01px] relative shrink-0 w-full" data-name="Container">
                          <div className="content-stretch flex flex-col gap-[9.3px] items-start p-[24px] relative w-full">
                            <div className="content-stretch flex h-[21.6px] items-start relative shrink-0 w-full" data-name="Container">
                              <HeadingText text="Structured learning with Udemy Business" />
                            </div>
                            <div className="h-[45px] max-w-[600px] shrink-0 w-full" data-name="Heading 3" />
                          </div>
                        </div>
                        <Container2 additionalClassNames="mb-[-0.01px] w-full">
                          <div className="h-[123.19px] relative shrink-0 w-full" data-name="Container">
                            <div className="content-stretch flex items-start justify-between pr-[0.01px] relative size-full">
                              <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
                                <div className="h-full max-h-[64px] max-w-[64px] relative shrink-0 w-[64px]" data-name="content.webp">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgContentWebp} />
                                  </div>
                                </div>
                                <div className="content-stretch flex flex-col gap-[8px] h-full items-start min-h-[80px] min-w-[252.66000366210938px] relative shrink-0" data-name="Container">
                                  <div className="content-stretch flex flex-col items-start max-w-[600px] relative shrink-0 w-full" data-name="Heading 3">
                                    <div className="flex flex-col font-['Udemy_Sans_Web:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2f31] text-[16px] whitespace-nowrap">
                                      <p className="leading-[19.2px]">Find the right content</p>
                                    </div>
                                  </div>
                                  <Container text="Explore course categories and" text1="search for skills." additionalClassNames="pb-[16px] w-full" />
                                  <div className="absolute bottom-[-0.6px] content-stretch flex flex-col items-start left-0 right-[58.2%]" data-name="Container">
                                    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Link">
                                      <Text1 text="Start exploring" additionalClassNames="flex-[1_0_0] min-h-px min-w-px" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
                                <div className="h-full max-h-[64px] max-w-[64px] relative shrink-0 w-[64px]" data-name="leading-high-performance-teams.webp">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgLeadingHighPerformanceTeamsWebp} />
                                  </div>
                                </div>
                                <div className="content-stretch flex flex-col gap-[8px] h-full items-start min-h-[80px] min-w-[252.66000366210938px] relative shrink-0" data-name="Container">
                                  <div className="h-[20px] max-w-[600px] shrink-0 w-full" data-name="Heading 3" />
                                  <Container text="Assign or recommend content to" text1="groups or individuals." additionalClassNames="pb-[16px] w-full" />
                                  <div className="absolute bottom-[-0.6px] content-stretch flex flex-col items-start left-0 right-[67.8%]" data-name="Container">
                                    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Link">
                                      <Text1 text="Learn more" additionalClassNames="flex-[1_0_0] min-h-px min-w-px" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
                                <div className="h-full max-h-[64px] max-w-[64px] relative shrink-0 w-[64px]" data-name="co-hort.webp">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgCoHortWebp} />
                                  </div>
                                </div>
                                <div className="content-stretch flex flex-col gap-[8px] h-full items-start min-h-[80px] min-w-[252.66000366210938px] relative shrink-0" data-name="Container">
                                  <div className="content-stretch flex flex-col items-start max-w-[600px] relative shrink-0 w-full" data-name="Heading 3">
                                    <div className="flex flex-col font-['Udemy_Sans_Web:Bold',sans-serif] justify-center leading-[19.2px] not-italic relative shrink-0 text-[#2d2f31] text-[16px] whitespace-nowrap">
                                      <p className="mb-0">Check progress of assigned</p>
                                      <p>learning</p>
                                    </div>
                                  </div>
                                  <Container text="View assigned learning to easily" text1="track progress." additionalClassNames="pb-[16px] w-full" />
                                  <div className="absolute bottom-[-0.6px] content-stretch flex flex-col items-start left-0 right-[35.12%]" data-name="Container">
                                    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Link">
                                      <Text1 text="View assigned learning" additionalClassNames="flex-[1_0_0] min-h-px min-w-px" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Container2>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#2d2f31] bottom-[-813.41px] content-stretch flex flex-col items-start left-0 pb-[0.01px] pt-[25px] px-[48px] right-0" data-name="Footer">
        <div aria-hidden="true" className="absolute border-[#3e4143] border-solid border-t inset-0 pointer-events-none" />
        <div className="content-stretch flex h-[110.38px] items-start justify-between mb-[-0.01px] relative shrink-0 w-full" data-name="Container">
          <div className="content-stretch flex flex-col items-start justify-center pr-[16px] relative self-stretch shrink-0" data-name="List:margin">
            <div className="content-stretch flex flex-col h-[110.38px] items-start min-w-[256px] relative shrink-0 w-[256px]" data-name="List">
              <Text3 text="Get the app" additionalClassNames="w-full" />
              <Text3 text="About us" additionalClassNames="w-full" />
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start justify-center pr-[16px] relative self-stretch shrink-0" data-name="List:margin">
            <div className="content-stretch flex flex-col h-[110.38px] items-start min-w-[256px] relative shrink-0 w-[256px]" data-name="List">
              <Text3 text="Help and Support" additionalClassNames="w-full" />
              <Text3 text="Terms" additionalClassNames="w-full" />
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start justify-center pr-[16px] relative self-stretch shrink-0" data-name="List:margin">
            <div className="content-stretch flex flex-col h-[110.38px] items-start min-w-[256px] relative shrink-0 w-[256px]" data-name="List">
              <Text3 text="Privacy policy" additionalClassNames="w-full" />
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
                <Text3 text="Cookie settings" />
              </div>
              <Text3 text="Sitemap" additionalClassNames="w-full" />
              <Text3 text="Accessibility statement" additionalClassNames="w-full" />
            </div>
          </div>
          <div className="flex-[1_0_0] min-h-px min-w-[140px] relative self-stretch" data-name="Margin">
            <div className="flex flex-col items-end justify-center min-w-[inherit] size-full">
              <div className="content-stretch flex flex-col items-end justify-center min-w-[inherit] pl-[388px] relative size-full">
                <div className="content-stretch flex flex-col h-[110.38px] items-start justify-end pb-[70.38px] relative shrink-0 w-full" data-name="Container">
                  <div className="h-[40px] max-w-[140px] min-w-[140px] relative shrink-0 w-full" data-name="Button">
                    <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none" />
                    <div className="flex flex-row items-center max-w-[inherit] min-w-[inherit] size-full">
                      <div className="content-stretch flex items-center max-w-[inherit] min-w-[inherit] pl-[17px] pr-[46.2px] py-[8.8px] relative size-full">
                        <Wrapper7>
                          <g id="icon-language">
                            <path d={svgPaths.p237d1900} fill="var(--fill-0, black)" id="Vector" />
                          </g>
                        </Wrapper7>
                        <div className="content-stretch flex flex-col items-start pl-[4px] relative shrink-0" data-name="Margin">
                          <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
                            <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
                              <p className="leading-[22.4px]">English</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-center justify-between mb-[-0.01px] pb-[32px] pt-[64px] relative shrink-0 w-full" data-name="Container">
          <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Link">
            <div className="content-stretch flex flex-col items-start max-w-[200px] overflow-clip relative shrink-0 w-[200px]" data-name="logo-ub-inverted.svg">
              <div className="content-stretch flex flex-col h-[34.04px] items-center justify-center overflow-clip px-[0.007px] relative shrink-0 w-[200px]" data-name="logo-ub-inverted.svg fill">
                <div className="h-[34.04px] relative shrink-0 w-[199.985px]" data-name="logo-ub-inverted.svg">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 199.985 34.04">
                    <g clipPath="url(#clip0_481_4534)" id="logo-ub-inverted.svg">
                      <path d={svgPaths.p3c356d00} fill="var(--fill-0, #A435F0)" id="Vector" />
                      <path d={svgPaths.p34487800} fill="var(--fill-0, white)" id="Vector_2" />
                      <path d={svgPaths.p25cb0c00} fill="var(--fill-0, #A435F0)" id="Vector_3" />
                    </g>
                    <defs>
                      <clipPath id="clip0_481_4534">
                        <rect fill="white" height="34.04" width="199.985" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
            <div className="flex flex-col font-['Udemy_Sans_Web:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">
              <p className="leading-[16.8px]">© 2024 Udemy, Inc.</p>
            </div>
          </div>
        </div>
      </div>
      <Header className="-translate-x-1/2 absolute left-1/2 shadow-[0px_2px_4px_0px_rgba(6,17,118,0.08),0px_4px_12px_0px_rgba(6,17,118,0.08)] top-0 w-[1440px]" />
    </div>
  );
}