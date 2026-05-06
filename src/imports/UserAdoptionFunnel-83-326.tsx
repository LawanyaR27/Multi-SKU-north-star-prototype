import svgPaths from "./svg-kbcb89j197";
import imgJingling from "figma:asset/5f16a6d6f695dd7be1cdbae2a1e9265454a541e7.png";
import imgArrowRight7F5Fae22E939600B89338293E47Efe68Png from "figma:asset/5a4e390c48659b2d4b2f425a67d676a4551514de.png";

function Link() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-1/2 translate-y-[-50%]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-8 not-italic text-[#2a2b3f] text-[16px] text-left top-[18.75px] translate-y-[-50%] w-[71.31px]">
        <p className="block leading-[19.2px]">Overview</p>
      </div>
    </div>
  );
}

function Item() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-2" data-name="Item">
      <Link />
    </div>
  );
}

function Heading3Button() {
  return (
    <div className="absolute h-[19.2px] left-8 rounded top-4 w-[105.85px]" data-name="Heading 3 → Button">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.6px] translate-y-[-50%] w-[106.05px]">
        <p className="block leading-[19.2px]">Manage users</p>
      </div>
    </div>
  );
}

function IconExpand() {
  return (
    <div
      className="absolute h-[34.04px] left-12 rounded translate-y-[-50%] w-[200px]"
      data-name="Link"
      style={{ top: "calc(50% + 83.685px)" }}
    >
      <div
        className="absolute h-[34.04px] left-1/2 overflow-clip top-1/2 translate-x-[-50%] translate-y-[-50%] w-[200px]"
        data-name="Udemy Business"
      >
        <div
          className="absolute h-[34.04px] left-0 overflow-clip top-0 w-[200px]"
          data-name="logo-ub-inverted.svg fill"
        >
          <div
            className="absolute h-[34.043px] left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] w-[200px]"
            data-name="logo-ub-inverted.svg"
          >
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 200 35">
              <g clipPath="url(#clip0_7_3035)" id="logo-ub-inverted.svg">
                <path d={svgPaths.p179a7e80} fill="var(--fill-0, #A435F0)" id="Vector" />
                <path d={svgPaths.p1130c0c0} fill="var(--fill-0, white)" id="Vector_2" />
                <path d={svgPaths.p271e6830} fill="var(--fill-0, #A435F0)" id="Vector_3" />
              </g>
              <defs>
                <clipPath id="clip0_7_3035">
                  <rect fill="white" height="34.0426" width="200" />
                </clipPath>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Svg() {
  return (
    <div className="absolute left-[275px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute h-[52px] left-0 right-4 rounded top-px" data-name="Container">
      <Heading3Button />
      <Svg />
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="absolute h-[53px] left-0 right-0 top-[54.4px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container />
    </div>
  );
}

function Link1() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-1/2 translate-y-[-50%]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[22.4px] justify-center leading-[0] left-8 not-italic text-[#2a2b3f] text-[16px] text-left top-[19.2px] translate-y-[-50%] w-[90.59px]">
        <p className="block leading-[22.4px]">Skill insights</p>
      </div>
    </div>
  );
}

function Item1() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-2" data-name="Item">
      <Link1 />
    </div>
  );
}

function Link2() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-1/2 translate-y-[-50%]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[22.4px] justify-center leading-[0] left-8 not-italic text-[#2a2b3f] text-[16px] text-left top-[19.2px] translate-y-[-50%] w-[149.29px]">
        <p className="block leading-[22.4px]">User adoption funnel</p>
      </div>
    </div>
  );
}

function Item2() {
  return (
    <div
      className="absolute bg-[rgba(255,255,255,0)] h-[38.4px] left-0 overflow-clip right-0 top-[46.39px]"
      data-name="Item"
    >
      <Link2 />
      <div className="absolute inset-0 pointer-events-none shadow-[6px_0px_0px_-1px_inset_#33364a]" />
    </div>
  );
}

function Link3() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-1/2 translate-y-[-50%]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[22.4px] justify-center leading-[0] left-8 not-italic text-[#2a2b3f] text-[16px] text-left top-[19.2px] translate-y-[-50%] w-[88.46px]">
        <p className="block leading-[22.4px]">User activity</p>
      </div>
    </div>
  );
}

function Item3() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-[84.79px]" data-name="Item">
      <Link3 />
    </div>
  );
}

function Link4() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-1/2 translate-y-[-50%]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[22.4px] justify-center leading-[0] left-8 not-italic text-[#2a2b3f] text-[16px] text-left top-[19.2px] translate-y-[-50%] w-[111.29px]">
        <p className="block leading-[22.4px]">Course insights</p>
      </div>
    </div>
  );
}

function Item4() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-[123.19px]" data-name="Item">
      <Link4 />
    </div>
  );
}

function Link5() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-1/2 translate-y-[-50%]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[22.4px] justify-center leading-[0] left-8 not-italic text-[#2a2b3f] text-[16px] text-left top-[19.2px] translate-y-[-50%] w-[93.41px]">
        <p className="block leading-[22.4px]">Path insights</p>
      </div>
    </div>
  );
}

function Item5() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-[161.59px]" data-name="Item">
      <Link5 />
    </div>
  );
}

function Link6() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-1/2 translate-y-[-50%]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[22.4px] justify-center leading-[0] left-8 not-italic text-[#2a2b3f] text-[16px] text-left top-[19.2px] translate-y-[-50%] w-[107.08px]">
        <p className="block leading-[22.4px]">Badge insights</p>
      </div>
    </div>
  );
}

function Item6() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-[199.99px]" data-name="Item">
      <Link6 />
    </div>
  );
}

function Link7() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-1/2 translate-y-[-50%]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[22.4px] justify-center leading-[0] left-8 not-italic text-[#2a2b3f] text-[16px] text-left top-[19.2px] translate-y-[-50%] w-[143.29px]">
        <p className="block leading-[22.4px]">Ratings and reviews</p>
      </div>
    </div>
  );
}

function Item7() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-[238.39px]" data-name="Item">
      <Link7 />
    </div>
  );
}

function Link8() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-1/2 translate-y-[-50%]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[22.4px] justify-center leading-[0] left-8 not-italic text-[#2a2b3f] text-[16px] text-left top-[19.2px] translate-y-[-50%] w-[125.5px]">
        <p className="block leading-[22.4px]">Learner feedback</p>
      </div>
    </div>
  );
}

function Item8() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-[276.78px]" data-name="Item">
      <Link8 />
    </div>
  );
}

function Link9() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-1/2 translate-y-[-50%]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[22.4px] justify-center leading-[0] left-8 not-italic text-[#2a2b3f] text-[16px] text-left top-[19.2px] translate-y-[-50%] w-[139.67px]">
        <p className="block leading-[22.4px]">Data export reports</p>
      </div>
    </div>
  );
}

function Item9() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-[315.18px]" data-name="Item">
      <Link9 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute h-[361.59px] left-0 right-4 top-[53px]" data-name="Group">
      <Item1 />
      <Item2 />
      <Item3 />
      <Item4 />
      <Item5 />
      <Item6 />
      <Item7 />
      <Item8 />
      <Item9 />
    </div>
  );
}

function Heading3Button1() {
  return (
    <div className="absolute h-[19.2px] left-8 rounded top-4 w-[169.57px]" data-name="Heading 3 → Button">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.6px] translate-y-[-50%] w-[169.77px]">
        <p className="block leading-[19.2px]">Insights and reporting</p>
      </div>
    </div>
  );
}

function Svg1() {
  return (
    <div className="relative size-5" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute h-[52px] left-0 right-4 rounded top-px" data-name="Container">
      <Heading3Button1 />
      <div className="absolute flex items-center justify-center left-[275px] size-5 top-4">
        <div className="flex-none rotate-[180deg]">
          <Svg1 />
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="absolute h-[414.59px] left-0 right-0 top-[107.4px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Group />
      <Container1 />
    </div>
  );
}

function Heading3Button2() {
  return (
    <div className="absolute h-[19.2px] left-8 rounded top-4 w-[124.26px]" data-name="Heading 3 → Button">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.6px] translate-y-[-50%] w-[124.46px]">
        <p className="block leading-[19.2px]">Manage courses</p>
      </div>
    </div>
  );
}

function Svg2() {
  return (
    <div className="absolute left-[275px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute h-[52px] left-0 right-4 rounded top-px" data-name="Container">
      <Heading3Button2 />
      <Svg2 />
    </div>
  );
}

function HorizontalBorder2() {
  return (
    <div className="absolute h-[53px] left-0 right-0 top-[521.98px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container2 />
    </div>
  );
}

function Heading3Button3() {
  return (
    <div className="absolute h-[19.2px] left-8 rounded top-4 w-[137.3px]" data-name="Heading 3 → Button">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.6px] translate-y-[-50%] w-[137.5px]">
        <p className="block leading-[19.2px]">Assigned learning</p>
      </div>
    </div>
  );
}

function Svg3() {
  return (
    <div className="absolute left-[275px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute h-[52px] left-0 right-4 rounded top-px" data-name="Container">
      <Heading3Button3 />
      <Svg3 />
    </div>
  );
}

function HorizontalBorder3() {
  return (
    <div className="absolute h-[53px] left-0 right-0 top-[574.98px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container3 />
    </div>
  );
}

function Link10() {
  return (
    <div className="absolute h-[38.4px] left-0 right-[51.4px] top-1/2 translate-y-[-50%]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-8 not-italic text-[#2a2b3f] text-[16px] text-left top-[18.75px] translate-y-[-50%] w-[194.54px]">
        <p className="block leading-[19.2px]">Manage company badges</p>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div
      className="absolute bg-[#e9eaf2] h-[22.4px] left-[259.6px] rounded top-[8.75px] w-[43.4px]"
      data-name="Background"
    >
      <div
        className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[15.5px] justify-center leading-[0] left-2 not-italic text-[#33364a] text-[12px] text-left tracking-[0.2px] translate-y-[-50%] w-[27.6px]"
        style={{ top: "calc(50% - 0.45px)" }}
      >
        <p className="adjustLetterSpacing block leading-[14.4px]">Beta</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-[9px]" data-name="Container">
      <Link10 />
      <Background />
    </div>
  );
}

function Item10() {
  return (
    <div className="absolute h-[55.4px] left-0 right-0 top-[627.98px]" data-name="Item">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container4 />
    </div>
  );
}

function Heading3Button4() {
  return (
    <div className="absolute h-[19.2px] left-8 rounded top-4 w-[65.2px]" data-name="Heading 3 → Button">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.6px] translate-y-[-50%] w-[65.4px]">
        <p className="block leading-[19.2px]">Settings</p>
      </div>
    </div>
  );
}

function Svg4() {
  return (
    <div className="absolute left-[275px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute h-[52px] left-0 right-4 rounded top-px" data-name="Container">
      <Heading3Button4 />
      <Svg4 />
    </div>
  );
}

function Border() {
  return (
    <div className="absolute h-[54px] left-0 right-0 top-[683.38px]" data-name="Border">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container5 />
    </div>
  );
}

function Link11() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-1/2 translate-y-[-50%]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-8 not-italic text-[#2a2b3f] text-[16px] text-left top-[18.75px] translate-y-[-50%] w-[80.25px]">
        <p className="block leading-[19.2px]">Resources</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute h-[38.4px] left-0 right-0 top-2" data-name="Container">
      <Link11 />
    </div>
  );
}

function Item11() {
  return (
    <div className="absolute h-[55.4px] left-0 right-0 top-[737.38px]" data-name="Item">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[0px_0px_1px] border-solid inset-0 pointer-events-none"
      />
      <Container6 />
    </div>
  );
}

function List() {
  return (
    <div className="absolute h-[792.78px] left-0 right-px top-[84.8px]" data-name="List">
      <Item />
      <HorizontalBorder />
      <HorizontalBorder1 />
      <HorizontalBorder2 />
      <HorizontalBorder3 />
      <Item10 />
      <Border />
      <Item11 />
    </div>
  );
}

function Nav() {
  return (
    <div className="absolute bottom-0 left-0 top-0 w-[312px]" data-name="Nav">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[28.8px] justify-center leading-[0] left-8 not-italic text-[#2a2b3f] text-[24px] text-left top-[46.4px] translate-y-[-50%] w-[137.4px]">
        <p className="block leading-[28.8px]">Admin tools</p>
      </div>
      <List />
    </div>
  );
}

function Link12() {
  return (
    <div className="absolute h-[23px] left-6 top-[106.2px] w-[91.52px]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[23px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[18px] text-left top-[11.5px] translate-y-[-50%] w-[91.72px]">
        <p className="[text-decoration-line:underline] [text-decoration-style:solid] [text-underline-position:from-font] block leading-[25.2px]">
          Learn more
        </p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div
      className="absolute h-[16.8px] overflow-clip top-1/2 translate-x-[-50%] translate-y-[-50%] w-[44.48px]"
      data-name="Container"
      style={{ left: "calc(50% - 10px)" }}
    >
      <div
        className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[18px] justify-center leading-[0] not-italic text-[#ffffff] text-[14px] text-center top-2 translate-x-[-50%] translate-y-[-50%] w-[44.68px]"
        style={{ left: "calc(50% + 0.1px)" }}
      >
        <p className="block leading-[16.8px]">Export</p>
      </div>
    </div>
  );
}

function Svg5() {
  return (
    <div
      className="absolute size-4 top-1/2 translate-x-[-50%] translate-y-[-50%]"
      data-name="SVG"
      style={{ left: "calc(50% + 24.24px)" }}
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon-expand">
          <path d={svgPaths.p310a8870} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bg-[#6d28d2] h-10 left-[1015.52px] rounded top-6 w-[88.48px]" data-name="Button">
      <Container7 />
      <Svg5 />
    </div>
  );
}

function Container8() {
  return (
    <div
      className="absolute h-[16.8px] left-1/2 overflow-clip top-1/2 translate-x-[-50%] translate-y-[-50%] w-[56.91px]"
      data-name="Container"
    >
      <div
        className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[18px] justify-center leading-[0] not-italic text-[#6d28d2] text-[14px] text-center top-2 translate-x-[-50%] translate-y-[-50%] w-[57.11px]"
        style={{ left: "calc(50% + 0.1px)" }}
      >
        <p className="block leading-[16.8px]">All users</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div
      className="absolute h-10 left-6 rounded translate-y-[-50%] w-[82.91px]"
      data-name="Button"
      style={{ top: "calc(50% - 485.69px)" }}
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#6d28d2] border-solid inset-0 pointer-events-none rounded"
      />
      <Container8 />
    </div>
  );
}

function Input() {
  return <div className="absolute bg-[#0075ff] left-0 rounded-[2.5px] size-px top-2" data-name="Input" />;
}

function Frame() {
  return (
    <div className="absolute left-0 size-4 top-0" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon-tick">
          <path d={svgPaths.p2e6f5a00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg6() {
  return (
    <div className="absolute bg-[#6d28d2] left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#6d28d2] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label() {
  return (
    <div
      className="absolute h-[35.59px] left-[122.91px] translate-y-[-50%] w-[180px]"
      data-name="Label"
      style={{ top: "calc(50% - 485.695px)" }}
    >
      <Input />
      <Svg6 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[126.51px]">
        <p className="block leading-[19.6px]">Exclude deactivated</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div
      className="absolute h-[14.4px] left-4 overflow-clip translate-y-[-50%] w-[133.77px]"
      data-name="Container"
      style={{ top: "calc(50% - 14px)" }}
    >
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[15.5px] justify-center leading-[0] left-0 not-italic text-[#595c73] text-[12px] text-left top-[6.75px] tracking-[0.2px] translate-y-[-50%] uppercase w-[133.97px]">
        <p className="adjustLetterSpacing block leading-[14.4px]">Licenses allocated</p>
      </div>
    </div>
  );
}

function ImgGetInfo() {
  return (
    <div className="absolute left-[153.77px] size-4 top-4" data-name="Img - Get info">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon-info">
          <path d={svgPaths.peca5680} fill="var(--fill-0, #595C73)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute bottom-4 h-[19.59px] left-[170.39px] rounded w-[113.93px]" data-name="Button">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[14px] text-left top-[9.5px] translate-y-[-50%] w-[114.13px]">
        <p className="[text-decoration-line:underline] [text-decoration-style:solid] [text-underline-position:from-font] block leading-[19.6px]">
          Buy more licenses
        </p>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div
      className="absolute bg-[#f6f7f9] bottom-[1041.77px] left-6 right-[754.66px] top-[234.39px]"
      data-name="Background"
    >
      <Container9 />
      <ImgGetInfo />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-6 justify-center leading-[0] left-[15.84px] not-italic text-[#595c73] text-[24px] text-left top-[47.64px] translate-y-[-50%] w-[88px]">
        <p className="block leading-[24px]">10,000</p>
      </div>
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-[100.11px] not-italic text-[#595c73] text-[14px] text-left top-[49.91px] translate-y-[-50%] w-[62.48px]">
        <p className="block leading-[19.6px]">of 20,000</p>
      </div>
      <Button2 />
    </div>
  );
}

function Container10() {
  return (
    <div
      className="absolute h-[14.4px] left-4 overflow-clip translate-y-[-50%] w-[135.68px]"
      data-name="Container"
      style={{ top: "calc(50% - 14px)" }}
    >
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[15.5px] justify-center leading-[0] left-0 not-italic text-[#595c73] text-[12px] text-left top-[6.75px] tracking-[0.2px] translate-y-[-50%] uppercase w-[135.88px]">
        <p className="adjustLetterSpacing block leading-[14.4px]">Pending invitations</p>
      </div>
    </div>
  );
}

function ImgGetInfo1() {
  return (
    <div className="absolute left-[155.68px] size-4 top-4" data-name="Img - Get info">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon-info">
          <path d={svgPaths.peca5680} fill="var(--fill-0, #595C73)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute bottom-4 h-[19.59px] left-[84.91px] rounded w-[110.41px]" data-name="Button">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[14px] text-left top-[9.5px] translate-y-[-50%] w-[110.61px]">
        <p className="[text-decoration-line:underline] [text-decoration-style:solid] [text-underline-position:from-font] block leading-[19.6px]">
          Email these users
        </p>
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="absolute bg-[#f6f7f9] inset-[234.39px_389.32px_1041.77px_389.34px]" data-name="Background">
      <Container10 />
      <ImgGetInfo1 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-6 justify-center leading-[0] left-4 not-italic text-[#595c73] text-[24px] text-left top-12 translate-y-[-50%] w-[61.11px]">
        <p className="block leading-[24px]">2,221</p>
      </div>
      <Button3 />
    </div>
  );
}

function Container11() {
  return (
    <div
      className="absolute h-[14.4px] left-4 overflow-clip translate-y-[-50%] w-[160.08px]"
      data-name="Container"
      style={{ top: "calc(50% - 14px)" }}
    >
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[15.5px] justify-center leading-[0] left-0 not-italic text-[#595c73] text-[12px] text-left top-[6.75px] tracking-[0.2px] translate-y-[-50%] uppercase w-[160.28px]">
        <p className="adjustLetterSpacing block leading-[14.4px]">Organization adoption</p>
      </div>
    </div>
  );
}

function ImgGetInfo2() {
  return (
    <div className="absolute left-[180.08px] size-4 top-4" data-name="Img - Get info">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon-info">
          <path d={svgPaths.peca5680} fill="var(--fill-0, #595C73)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute bottom-4 h-[19.59px] left-[57.88px] rounded w-[71.18px]" data-name="Button">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[14px] text-left top-[9.5px] translate-y-[-50%] w-[71.38px]">
        <p className="[text-decoration-line:underline] [text-decoration-style:solid] [text-underline-position:from-font] block leading-[19.6px]">
          Learn more
        </p>
      </div>
    </div>
  );
}

function Background3() {
  return (
    <div className="absolute bg-[#f6f7f9] inset-[234.39px_23.99px_1041.77px_754.67px]" data-name="Background">
      <Container11 />
      <ImgGetInfo2 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-6 justify-center leading-[0] left-[16.17px] not-italic text-[#595c73] text-[24px] text-left top-[47.64px] translate-y-[-50%] w-[42px]">
        <p className="block leading-[24px]">5%</p>
      </div>
      <Button4 />
    </div>
  );
}

function Container12() {
  return (
    <div
      className="absolute h-[14.4px] left-10 overflow-clip translate-y-[-50%] w-[44.58px]"
      data-name="Container"
      style={{ top: "calc(50% - 341.69px)" }}
    >
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[15.5px] justify-center leading-[0] left-0 not-italic text-[#595c73] text-[12px] text-left top-[6.75px] tracking-[0.2px] translate-y-[-50%] uppercase w-[44.78px]">
        <p className="adjustLetterSpacing block leading-[14.4px]">Joined</p>
      </div>
    </div>
  );
}

function ImgGetInfo3() {
  return (
    <div className="absolute left-[88.58px] size-4 top-[326.39px]" data-name="Img - Get info">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon-info">
          <path d={svgPaths.peca5680} fill="var(--fill-0, #595C73)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ImgGetPercentageInfo() {
  return (
    <div className="absolute left-[204.45px] size-4 top-[381.78px]" data-name="Img - Get percentage info">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon-info">
          <path d={svgPaths.peca5680} fill="var(--fill-0, #595C73)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container13() {
  return (
    <div
      className="absolute h-[14.4px] left-[400px] overflow-clip translate-y-[-50%] w-[65.09px]"
      data-name="Container"
      style={{ top: "calc(50% - 341.69px)" }}
    >
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[15.5px] justify-center leading-[0] left-0 not-italic text-[#595c73] text-[12px] text-left top-[6.75px] tracking-[0.2px] translate-y-[-50%] uppercase w-[65.29px]">
        <p className="adjustLetterSpacing block leading-[14.4px]">Enrolled</p>
      </div>
    </div>
  );
}

function ImgGetInfo4() {
  return (
    <div className="absolute left-[469.09px] size-4 top-[326.39px]" data-name="Img - Get info">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon-info">
          <path d={svgPaths.peca5680} fill="var(--fill-0, #595C73)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container14() {
  return (
    <div
      className="absolute h-[14.4px] left-[760px] overflow-clip translate-y-[-50%] w-[60.59px]"
      data-name="Container"
      style={{ top: "calc(50% - 341.69px)" }}
    >
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[15.5px] justify-center leading-[0] left-0 not-italic text-[#595c73] text-[12px] text-left top-[6.75px] tracking-[0.2px] translate-y-[-50%] uppercase w-[60.79px]">
        <p className="adjustLetterSpacing block leading-[14.4px]">Watched</p>
      </div>
    </div>
  );
}

function ImgGetInfo5() {
  return (
    <div className="absolute left-[824.59px] size-4 top-[326.39px]" data-name="Img - Get info">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon-info">
          <path d={svgPaths.peca5680} fill="var(--fill-0, #595C73)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute left-0 opacity-[0.01] overflow-clip size-px top-[197px]" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[22.4px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[11.2px] translate-y-[-50%] w-[170.34px]">
        <p className="block leading-[22.4px]">End of interactive chart.</p>
      </div>
    </div>
  );
}

function RegionChartHighchartsInteractiveChart() {
  return (
    <div
      className="absolute h-[200px] left-6 overflow-clip right-6 top-[415.58px]"
      data-name="Region - Chart. Highcharts interactive chart."
    >
      <Container15 />
    </div>
  );
}

function Container16() {
  return (
    <div
      className="absolute h-[14.4px] left-10 overflow-clip translate-y-[-50%] w-[133.59px]"
      data-name="Container"
      style={{ top: "calc(50% - 44.5px)" }}
    >
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[15.5px] justify-center leading-[0] left-0 not-italic text-[#595c73] text-[12px] text-left top-[6.75px] tracking-[0.2px] translate-y-[-50%] uppercase w-[133.79px]">
        <p className="adjustLetterSpacing block leading-[14.4px]">Licenses remaining</p>
      </div>
    </div>
  );
}

function ImgGetInfo6() {
  return (
    <div className="absolute left-[177.59px] size-4 top-[623.58px]" data-name="Img - Get info">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon-info">
          <path d={svgPaths.peca5680} fill="var(--fill-0, #595C73)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute h-[19.59px] left-10 rounded top-[714.77px] w-[113.93px]" data-name="Button">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[14px] text-left top-[9.5px] translate-y-[-50%] w-[114.13px]">
        <p className="[text-decoration-line:underline] [text-decoration-style:solid] [text-underline-position:from-font] block leading-[19.6px]">
          Buy more licenses
        </p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute h-[19.59px] left-10 rounded top-[741.16px] w-[71.63px]" data-name="Button">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[14px] text-left top-[9.5px] translate-y-[-50%] w-[71.83px]">
        <p className="[text-decoration-line:underline] [text-decoration-style:solid] [text-underline-position:from-font] block leading-[19.6px]">
          Invite users
        </p>
      </div>
    </div>
  );
}

function Svg7() {
  return (
    <div className="relative size-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon-arrow-right">
          <path d={svgPaths.p29dafe80} fill="var(--fill-0, #D51C0F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container17() {
  return (
    <div
      className="absolute h-[14.4px] left-[420px] overflow-clip translate-y-[-50%] w-[93.09px]"
      data-name="Container"
      style={{ top: "calc(50% - 44.5px)" }}
    >
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[15.5px] justify-center leading-[0] left-0 not-italic text-[#d51c0f] text-[12px] text-left top-[6.75px] tracking-[0.2px] translate-y-[-50%] uppercase w-[93.29px]">
        <p className="adjustLetterSpacing block leading-[14.4px]">Not enrolled</p>
      </div>
    </div>
  );
}

function ImgGetInfo7() {
  return (
    <div className="absolute left-[517.09px] size-4 top-[623.58px]" data-name="Img - Get info">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon-info">
          <path d={svgPaths.peca5680} fill="var(--fill-0, #595C73)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute h-[19.59px] left-[400px] rounded top-[714.77px] w-[110.41px]" data-name="Button">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[14px] text-left top-[9.5px] translate-y-[-50%] w-[110.61px]">
        <p className="[text-decoration-line:underline] [text-decoration-style:solid] [text-underline-position:from-font] block leading-[19.6px]">
          Email these users
        </p>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute h-[19.59px] left-[400px] rounded top-[741.16px] w-[63.46px]" data-name="Button">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[14px] text-left top-[9.5px] translate-y-[-50%] w-[63.66px]">
        <p className="[text-decoration-line:underline] [text-decoration-style:solid] [text-underline-position:from-font] block leading-[19.6px]">
          Export list
        </p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div
      className="absolute h-[14.4px] left-[780px] overflow-clip translate-y-[-50%] w-[88.36px]"
      data-name="Container"
      style={{ top: "calc(50% - 44.5px)" }}
    >
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[15.5px] justify-center leading-[0] left-0 not-italic text-[#d51c0f] text-[12px] text-left top-[6.75px] tracking-[0.2px] translate-y-[-50%] uppercase w-[88.56px]">
        <p className="adjustLetterSpacing block leading-[14.4px]">Not watched</p>
      </div>
    </div>
  );
}

function ImgGetInfo8() {
  return (
    <div className="absolute left-[872.36px] size-4 top-[623.58px]" data-name="Img - Get info">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon-info">
          <path d={svgPaths.peca5680} fill="var(--fill-0, #595C73)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button9() {
  return (
    <div className="absolute h-[19.59px] left-[760px] rounded top-[714.77px] w-[110.41px]" data-name="Button">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[14px] text-left top-[9.5px] translate-y-[-50%] w-[110.61px]">
        <p className="[text-decoration-line:underline] [text-decoration-style:solid] [text-underline-position:from-font] block leading-[19.6px]">
          Email these users
        </p>
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="absolute h-[19.59px] left-[760px] rounded top-[741.16px] w-[63.46px]" data-name="Button">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[14px] text-left top-[9.5px] translate-y-[-50%] w-[63.66px]">
        <p className="[text-decoration-line:underline] [text-decoration-style:solid] [text-underline-position:from-font] block leading-[19.6px]">
          Export list
        </p>
      </div>
    </div>
  );
}

function Svg9() {
  return (
    <div className="absolute left-[25px] size-12 top-[25px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <g id="icon-lightbulb">
          <path d={svgPaths.p110c5080} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg10() {
  return (
    <div
      className="absolute size-8 top-1/2 translate-x-[-50%] translate-y-[-50%]"
      data-name="SVG"
      style={{ left: "calc(50% - 482px)" }}
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="icon-file-pdf">
          <path
            clipRule="evenodd"
            d={svgPaths.p34b3dc80}
            fill="var(--fill-0, #FF493C)"
            fillRule="evenodd"
            id="Vector"
          />
          <path d={svgPaths.p23ad3d00} fill="var(--fill-0, #FF493C)" id="Vector_2" />
          <path
            clipRule="evenodd"
            d={svgPaths.pbc19700}
            fill="var(--fill-0, #FF493C)"
            fillRule="evenodd"
            id="Vector_3"
          />
        </g>
      </svg>
    </div>
  );
}

function Heading3Link() {
  return (
    <div className="absolute h-[23px] left-[73px] right-[554.21px] top-[27.4px]" data-name="Heading 3 → Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[23px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[18px] text-left top-[11.5px] translate-y-[-50%] w-[402.99px]">
        <p className="block leading-[25.2px]">10 Marketing Tactics to Build a Culture of Learning</p>
      </div>
    </div>
  );
}

function OverlayBorderShadow() {
  return (
    <div
      className="absolute bg-[rgba(255,255,255,0)] h-[78px] left-[25px] right-[25px] top-[108.2px]"
      data-name="Overlay+Border+Shadow"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none shadow-[0px_2px_4px_0px_rgba(6,17,118,0.08),0px_4px_12px_0px_rgba(6,17,118,0.08)]"
      />
      <Svg10 />
      <Heading3Link />
    </div>
  );
}

function Svg11() {
  return (
    <div
      className="absolute size-8 top-1/2 translate-x-[-50%] translate-y-[-50%]"
      data-name="SVG"
      style={{ left: "calc(50% - 482px)" }}
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="icon-file-doc">
          <path d={svgPaths.p2931ff00} fill="var(--fill-0, #5022C3)" id="Vector" />
          <path
            clipRule="evenodd"
            d={svgPaths.p2c63ba00}
            fill="var(--fill-0, #5022C3)"
            fillRule="evenodd"
            id="Vector_2"
          />
        </g>
      </svg>
    </div>
  );
}

function Heading3Link1() {
  return (
    <div className="absolute h-[23px] left-[73px] right-[616.64px] top-[27.4px]" data-name="Heading 3 → Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[23px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[18px] text-left top-[11.5px] translate-y-[-50%] w-[340.56px]">
        <p className="block leading-[25.2px]">Email Template for Employee Engagement</p>
      </div>
    </div>
  );
}

function OverlayBorderShadow1() {
  return (
    <div
      className="absolute bg-[rgba(255,255,255,0)] h-[78px] left-[25px] right-[25px] top-[202.2px]"
      data-name="Overlay+Border+Shadow"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none shadow-[0px_2px_4px_0px_rgba(6,17,118,0.08),0px_4px_12px_0px_rgba(6,17,118,0.08)]"
      />
      <Svg11 />
      <Heading3Link1 />
    </div>
  );
}

function Svg12() {
  return (
    <div
      className="absolute size-8 top-1/2 translate-x-[-50%] translate-y-[-50%]"
      data-name="SVG"
      style={{ left: "calc(50% - 482px)" }}
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="icon-file-ppt">
          <path d={svgPaths.p18723100} fill="var(--fill-0, #C4710D)" id="Vector" />
          <path
            clipRule="evenodd"
            d={svgPaths.p262b000}
            fill="var(--fill-0, #C4710D)"
            fillRule="evenodd"
            id="Vector_2"
          />
          <path
            clipRule="evenodd"
            d={svgPaths.p2931ff00}
            fill="var(--fill-0, #C4710D)"
            fillRule="evenodd"
            id="Vector_3"
          />
        </g>
      </svg>
    </div>
  );
}

function Heading3Link2() {
  return (
    <div className="absolute h-[23px] left-[73px] right-[550.05px] top-[27.4px]" data-name="Heading 3 → Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[23px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[18px] text-left top-[11.5px] translate-y-[-50%] w-[407.15px]">
        <p className="block leading-[25.2px]">Posters to encourage learning amongst employees</p>
      </div>
    </div>
  );
}

function OverlayBorderShadow2() {
  return (
    <div
      className="absolute bg-[rgba(255,255,255,0)] h-[78px] left-[25px] right-[25px] top-[296.2px]"
      data-name="Overlay+Border+Shadow"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none shadow-[0px_2px_4px_0px_rgba(6,17,118,0.08),0px_4px_12px_0px_rgba(6,17,118,0.08)]"
      />
      <Svg12 />
      <Heading3Link2 />
    </div>
  );
}

function Svg13() {
  return (
    <div
      className="absolute left-[132.19px] size-5 translate-y-[-50%]"
      data-name="SVG"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-next">
          <path d={svgPaths.p2f35a000} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Link13() {
  return (
    <div className="absolute h-[22.4px] left-6 top-[25px] w-[152.19px]" data-name="Link">
      <div
        className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[16px] text-left translate-y-[-50%] w-[128.39px]"
        style={{ top: "calc(50% - 0.45px)" }}
      >
        <p className="block leading-[22.4px]">View all resources</p>
      </div>
      <Svg13 />
    </div>
  );
}

function HorizontalBorder4() {
  return (
    <div className="absolute h-[71.4px] left-px right-px top-[398.2px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Link13 />
    </div>
  );
}

function Border1() {
  return (
    <div className="absolute h-[470.59px] left-6 right-6 top-[785.56px]" data-name="Border">
      <div aria-hidden="true" className="absolute border border-[#d1d2e0] border-solid inset-0 pointer-events-none" />
      <Svg9 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[28.8px] justify-center leading-[0] left-[97px] not-italic text-[#2a2b3f] text-[24px] text-left top-[39.4px] translate-y-[-50%] w-[168.36px]">
        <p className="block leading-[28.8px]">Drive adoption</p>
      </div>
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[22.4px] justify-center leading-[0] left-[97px] not-italic text-[#2a2b3f] text-[16px] text-left top-[73px] translate-y-[-50%] w-[573.09px]">
        <p className="block leading-[22.4px]">{`We're here to help. Resources to help you increase adoption in your organization.`}</p>
      </div>
      <OverlayBorderShadow />
      <OverlayBorderShadow1 />
      <OverlayBorderShadow2 />
      <HorizontalBorder4 />
    </div>
  );
}

function Main() {
  return (
    <div className="absolute bottom-0 left-[312px] right-0 top-0" data-name="Main">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[38.4px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[32px] text-left top-[43.2px] translate-y-[-50%] w-[318.52px]">
        <p className="block leading-[38.4px]">User adoption funnel</p>
      </div>
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[23px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[18px] text-left top-[92.5px] translate-y-[-50%] w-[1074.51px]">
        <p className="block leading-[25.2px]">
          Understand how your employees are adopting learning. Adoption is when an employee enrolls in a course and
          watches their first video.
        </p>
      </div>
      <Link12 />
      <Button />
      <Button1 />
      <Label />
      <Background1 />
      <Background2 />
      <Background3 />
      <Container12 />
      <ImgGetInfo3 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[30px] justify-center leading-[0] left-10 not-italic text-[#595c73] text-[24px] text-left top-[362.89px] translate-y-[-50%] w-[72.23px]">
        <p className="block leading-[33.6px]">8,000</p>
      </div>
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-10 not-italic text-[#595c73] text-[14px] text-left top-[389.48px] translate-y-[-50%] w-[160.65px]">
        <p className="block leading-[19.6px]">80% of invitation sent</p>
      </div>
      <ImgGetPercentageInfo />
      <Container13 />
      <ImgGetInfo4 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[30px] justify-center leading-[0] left-[399.84px] not-italic text-[#595c73] text-[24px] text-left top-[363.03px] translate-y-[-50%] w-[117px]">
        <p className="block leading-[33.6px]">4,000</p>
      </div>
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-[400px] not-italic text-[#595c73] text-[14px] text-left top-[389.48px] translate-y-[-50%] w-[199.6px]">
        <p className="block leading-[19.6px]">50% of joined</p>
      </div>
      <Container14 />
      <ImgGetInfo5 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[30px] justify-center leading-[0] left-[759.84px] not-italic text-[#595c73] text-[24px] text-left top-[363.03px] translate-y-[-50%] w-[79px]">
        <p className="block leading-[33.6px]">2,000</p>
      </div>
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-[760px] not-italic text-[#595c73] text-[14px] text-left top-[389.48px] translate-y-[-50%] w-[196.93px]">
        <p className="block leading-[19.6px]">50% of enrolled</p>
      </div>
      <RegionChartHighchartsInteractiveChart />
      <Container16 />
      <ImgGetInfo6 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[30px] justify-center leading-[0] left-[39.84px] not-italic text-[#595c73] text-[24px] text-left top-[660.03px] translate-y-[-50%] w-[114px]">
        <p className="block leading-[33.6px]">10,000</p>
      </div>
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-10 not-italic text-[#595c73] text-[14px] text-left top-[686.67px] translate-y-[-50%] w-[158.15px]">
        <p className="block leading-[19.6px]">50% of licenses available</p>
      </div>
      <Button5 />
      <Button6 />
      <div
        className="absolute flex h-[22.605px] items-center justify-center left-[396.69px] translate-y-[-50%] w-[22.605px]"
        style={{ top: "calc(50% - 44.506px)" }}
      >
        <div className="flex-none rotate-[45deg]">
          <Svg7 />
        </div>
      </div>
      <Container17 />
      <ImgGetInfo7 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[30px] justify-center leading-[0] left-[400px] not-italic text-[#d51c0f] text-[24px] text-left top-[660.08px] translate-y-[-50%] w-[68.02px]">
        <p className="block leading-[33.6px]">4,000</p>
      </div>
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-[399.84px] not-italic text-[#d51c0f] text-[14px] text-left top-[687.03px] translate-y-[-50%] w-[259px]">
        <p className="block leading-[19.6px]">{`50% of users haven't enrolled yet`}</p>
      </div>
      <Button7 />
      <Button8 />
      <div
        className="absolute flex h-[22.605px] items-center justify-center left-[756.69px] translate-y-[-50%] w-[22.605px]"
        style={{ top: "calc(50% - 44.506px)" }}
      >
        <div className="flex-none rotate-[45deg]">
          <Svg7 />
        </div>
      </div>
      <Container18 />
      <ImgGetInfo8 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[30px] justify-center leading-[0] left-[759.84px] not-italic text-[#d51c0f] text-[24px] text-left top-[660.03px] translate-y-[-50%] w-[91px]">
        <p className="block leading-[33.6px]">2,000</p>
      </div>
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-[760px] not-italic text-[#d51c0f] text-[14px] text-left top-[686.67px] translate-y-[-50%] w-[246.18px]">
        <p className="block leading-[19.6px]">{`50% of users haven't watched a lecture`}</p>
      </div>
      <Button9 />
      <Button10 />
      <Border1 />
    </div>
  );
}

function Background4() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[1352.16px] left-[0.16px] right-[-0.16px] top-[71.97px]"
      data-name="Background"
    >
      <Nav />
      <Main />
    </div>
  );
}

function ItemLink() {
  return (
    <div className="absolute h-[27.59px] left-0 right-0 top-0" data-name="Item → Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#ffffff] text-[14px] text-left top-[13.5px] translate-y-[-50%] w-[73.73px]">
        <p className="block leading-[19.6px]">Get the app</p>
      </div>
    </div>
  );
}

function ItemLink1() {
  return (
    <div className="absolute h-[27.59px] left-0 right-0 top-[27.59px]" data-name="Item → Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#ffffff] text-[14px] text-left top-[13.5px] translate-y-[-50%] w-[55.9px]">
        <p className="block leading-[19.6px]">About us</p>
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="absolute bottom-[130.03px] left-12 top-[25px] w-64" data-name="List">
      <ItemLink />
      <ItemLink1 />
    </div>
  );
}

function ItemLink2() {
  return (
    <div className="absolute h-[27.59px] left-0 right-0 top-0" data-name="Item → Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#ffffff] text-[14px] text-left top-[13.5px] translate-y-[-50%] w-[110.36px]">
        <p className="block leading-[19.6px]">Help and Support</p>
      </div>
    </div>
  );
}

function ItemLink3() {
  return (
    <div className="absolute h-[27.59px] left-0 right-0 top-[27.59px]" data-name="Item → Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#ffffff] text-[14px] text-left top-[13.5px] translate-y-[-50%] w-[38.22px]">
        <p className="block leading-[19.6px]">Terms</p>
      </div>
    </div>
  );
}

function List2() {
  return (
    <div className="absolute bottom-[130.03px] left-80 top-[25px] w-64" data-name="List">
      <ItemLink2 />
      <ItemLink3 />
    </div>
  );
}

function ItemLink4() {
  return (
    <div className="absolute h-[27.59px] left-0 right-0 top-0" data-name="Item → Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#ffffff] text-[14px] text-left top-[13.5px] translate-y-[-50%] w-[85.44px]">
        <p className="block leading-[19.6px]">Privacy policy</p>
      </div>
    </div>
  );
}

function ItemButton() {
  return (
    <div className="absolute h-[27.59px] left-0 rounded top-[27.59px] w-[97.9px]" data-name="Item → Button">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#ffffff] text-[14px] text-left top-[13.5px] translate-y-[-50%] w-[98.1px]">
        <p className="block leading-[19.6px]">Cookie settings</p>
      </div>
    </div>
  );
}

function ItemLink5() {
  return (
    <div className="absolute h-[27.59px] left-0 right-0 top-[55.18px]" data-name="Item → Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#ffffff] text-[14px] text-left top-[13.5px] translate-y-[-50%] w-[52.38px]">
        <p className="block leading-[19.6px]">Sitemap</p>
      </div>
    </div>
  );
}

function ItemLink6() {
  return (
    <div className="absolute h-[27.59px] left-0 right-0 top-[82.78px]" data-name="Item → Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#ffffff] text-[14px] text-left top-[13.5px] translate-y-[-50%] w-[145.58px]">
        <p className="block leading-[19.6px]">Accessibility statement</p>
      </div>
    </div>
  );
}

function List3() {
  return (
    <div className="absolute bottom-[130.03px] left-[592px] top-[25px] w-64" data-name="List">
      <ItemLink4 />
      <ItemButton />
      <ItemLink5 />
      <ItemLink6 />
    </div>
  );
}

function Svg14() {
  return (
    <div className="absolute left-[17px] size-5 top-1/2 translate-y-[-50%]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-language">
          <path d={svgPaths.p3fd99c00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button11() {
  return (
    <div className="absolute h-10 left-[1252px] rounded top-[25px] w-[140px]" data-name="Button">
      <div
        aria-hidden="true"
        className="absolute border border-[#ffffff] border-solid inset-0 pointer-events-none rounded"
      />
      <Svg14 />
      <div
        className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[22.4px] justify-center leading-[0] not-italic text-[#ffffff] text-[16px] text-center top-[19.99px] translate-x-[-50%] translate-y-[-50%] w-[53px]"
        style={{ left: "calc(50% - 2.5px)" }}
      >
        <p className="block leading-[22.4px]">English</p>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bg-[#16161d] h-[265.41px] left-0 right-0 top-[1424.16px]" data-name="Footer">
      <div
        aria-hidden="true"
        className="absolute border-[#595c73] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <List1 />
      <List2 />
      <List3 />
      <Button11 />
      <IconExpand />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[16.8px] justify-center leading-[0] left-[1285.67px] not-italic text-[#ffffff] text-[12px] text-left top-[216.39px] translate-y-[-50%] w-[106.53px]">
        <p className="block leading-[16.8px]">© 2025 Udemy, Inc.</p>
      </div>
    </div>
  );
}

function Jingling() {
  return (
    <div
      className="absolute bg-[50.1%_50%] bg-no-repeat bg-size-[100%_100.03%] h-[33.99px] left-0 top-1/2 translate-y-[-50%] w-[73.83px]"
      data-name="Jingling"
      style={{ backgroundImage: `url('${imgJingling}')` }}
    />
  );
}

function Link15() {
  return (
    <div
      className="absolute h-[33.99px] left-6 translate-y-[-50%] w-[81.83px]"
      data-name="Link"
      style={{ top: "calc(50% - 0.005px)" }}
    >
      <Jingling />
    </div>
  );
}

function NavExploreButton() {
  return (
    <div className="absolute h-10 left-[105.83px] rounded top-4 w-[71.46px]" data-name="Nav - Explore → Button">
      <div
        className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] not-italic text-[#2a2b3f] text-[14px] text-center top-[19.7px] translate-x-[-50%] translate-y-[-50%] w-[47.66px]"
        style={{ left: "calc(50% + 0.1px)" }}
      >
        <p className="block leading-[19.6px]">Explore</p>
      </div>
    </div>
  );
}

function Link16() {
  return (
    <div className="absolute h-10 left-[177.29px] rounded top-4 w-[101.43px]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-1 not-italic text-[#2a2b3f] text-[14px] text-left top-[19.7px] translate-y-[-50%] w-[93.63px]">
        <p className="block leading-[19.6px]">Learning paths</p>
      </div>
    </div>
  );
}

function Label1() {
  return (
    <div className="absolute h-7 left-px overflow-clip top-px w-px" data-name="Label">
      <div
        className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[51.6px] justify-center leading-[16.8px] left-0 not-italic text-[#2a2b3f] text-[14px] text-left translate-y-[-50%] w-[58.98px]"
        style={{ top: "calc(50% - 4.4px)" }}
      >
        <p className="block mb-0">Search</p>
        <p className="block mb-0">for</p>
        <p className="block">anything</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute h-[18px] left-1 overflow-clip right-0 top-2" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#595c73] text-[14px] text-left top-[9px] translate-y-[-50%] w-[122.04px]">
        <p className="block leading-[normal]">Search for anything</p>
      </div>
    </div>
  );
}

function ComboboxMenu() {
  return (
    <div
      className="absolute h-[34px] left-8 overflow-clip right-6 rounded top-1/2 translate-y-[-50%]"
      data-name="Combobox menu"
    >
      <Container19 />
    </div>
  );
}

function ImgSubmitSearch() {
  return (
    <div
      className="absolute left-1/2 size-5 top-1/2 translate-x-[-50%] translate-y-[-50%]"
      data-name="Img - Submit search"
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-search">
          <path d={svgPaths.p2bada800} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button12() {
  return (
    <div className="absolute left-[-4px] opacity-50 rounded size-10 top-1/2 translate-y-[-50%]" data-name="Button">
      <ImgSubmitSearch />
    </div>
  );
}

function Form() {
  return (
    <div className="absolute inset-px" data-name="Form">
      <ComboboxMenu />
      <Button12 />
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div
      className="absolute bg-[#ffffff] h-12 left-[290.72px] right-[307.25px] rounded-[1000px] top-1/2 translate-y-[-50%]"
      data-name="Background+Border"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#9194ac] border-solid inset-0 pointer-events-none rounded-[1000px]"
      />
      <Label1 />
      <Form />
    </div>
  );
}

function Link17() {
  return (
    <div className="absolute h-10 left-[1144.75px] rounded top-4 w-[60.74px]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-3 not-italic text-[#2a2b3f] text-[14px] text-left top-[19.7px] translate-y-[-50%] w-[36.94px]">
        <p className="block leading-[19.6px]">Teach</p>
      </div>
    </div>
  );
}

function Link18() {
  return (
    <div className="absolute h-10 left-[1205.49px] rounded top-1/2 translate-y-[-50%] w-[58.09px]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-1 not-italic text-[#2a2b3f] text-[14px] text-left top-[19.7px] translate-y-[-50%] w-[50.29px]">
        <p className="block leading-[19.6px]">Manage</p>
      </div>
    </div>
  );
}

function Link19() {
  return (
    <div className="absolute h-10 left-[1263.59px] rounded top-4 w-[96.41px]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-3 not-italic text-[#2a2b3f] text-[14px] text-left top-[19.7px] translate-y-[-50%] w-[72.61px]">
        <p className="block leading-[19.6px]">My learning</p>
      </div>
    </div>
  );
}

function Background5() {
  return (
    <div
      className="absolute bg-[#16161d] left-1/2 rounded-[1000px] size-8 top-1/2 translate-x-[-50%] translate-y-[-50%]"
      data-name="Background"
    >
      <div
        className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[18px] justify-center leading-[0] not-italic text-[#ffffff] text-[14px] text-center translate-x-[-50%] translate-y-[-50%] w-[17.53px]"
        style={{ top: "calc(50% - 0.4px)", left: "calc(50% + 0.105px)" }}
      >
        <p className="block leading-[16.8px]">LR</p>
      </div>
    </div>
  );
}

function LinkMyProfile() {
  return (
    <div className="absolute h-10 left-[1360px] rounded top-4 w-14" data-name="Link - My profile">
      <Background5 />
    </div>
  );
}

function Header() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[72px] left-0 right-0 shadow-[0px_2px_4px_0px_rgba(6,17,118,0.08),0px_4px_12px_0px_rgba(6,17,118,0.08)] top-0"
      data-name="Header"
    >
      <Link15 />
      <NavExploreButton />
      <Link16 />
      <BackgroundBorder />
      <Link17 />
      <Link18 />
      <Link19 />
      <LinkMyProfile />
    </div>
  );
}

function OverlayShadow() {
  return (
    <div
      className="absolute bg-[rgba(255,255,255,0)] h-[72px] left-0 right-0 shadow-[0px_2px_4px_0px_rgba(6,17,118,0.08),0px_4px_12px_0px_rgba(6,17,118,0.08)] top-0"
      data-name="Overlay+Shadow"
    >
      <Header />
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute h-[1689.57px] left-0 right-0 top-0" data-name="Container">
      <Background4 />
      <Footer />
      <OverlayShadow />
    </div>
  );
}

function ArrowRight7F5Fae22E939600B89338293E47Efe68Png() {
  return (
    <div
      className="absolute bg-no-repeat bg-size-[100%_100%] bg-top-left left-1/2 size-6 top-1 translate-x-[-50%]"
      data-name="arrow-right.7f5fae22e939600b89338293e47efe68.png"
      style={{ backgroundImage: `url('${imgArrowRight7F5Fae22E939600B89338293E47Efe68Png}')` }}
    />
  );
}

function Background6() {
  return (
    <div className="absolute bg-[#f6f7f9] h-8 left-[185px] top-[66px] w-[30px]" data-name="Background">
      <ArrowRight7F5Fae22E939600B89338293E47Efe68Png />
    </div>
  );
}

function ArrowRight7F5Fae22E939600B89338293E47Efe68Png1() {
  return (
    <div
      className="absolute bg-no-repeat bg-size-[100%_100%] bg-top-left left-1/2 size-6 top-1 translate-x-[-50%]"
      data-name="arrow-right.7f5fae22e939600b89338293e47efe68.png"
      style={{ backgroundImage: `url('${imgArrowRight7F5Fae22E939600B89338293E47Efe68Png}')` }}
    />
  );
}

function Background7() {
  return (
    <div className="absolute bg-[#f6f7f9] h-8 left-[409px] top-[66px] w-[30px]" data-name="Background">
      <ArrowRight7F5Fae22E939600B89338293E47Efe68Png1 />
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute h-[200px] left-[-0.16px] overflow-clip top-[69.45px] w-[1080px]" data-name="Container">
      <Background6 />
      <Background7 />
    </div>
  );
}

function Container22() {
  return <div className="absolute left-0 opacity-[0.01] size-px top-[197px]" data-name="Container" />;
}

function ArrowRight7F5Fae22E939600B89338293E47Efe68Png2() {
  return (
    <div
      className="absolute bg-no-repeat bg-size-[100%_100%] bg-top-left left-1/2 size-6 top-1 translate-x-[-50%]"
      data-name="arrow-right.7f5fae22e939600b89338293e47efe68.png"
      style={{ backgroundImage: `url('${imgArrowRight7F5Fae22E939600B89338293E47Efe68Png}')` }}
    />
  );
}

function Background8() {
  return (
    <div className="absolute bg-[#f6f7f9] h-8 left-[622px] top-[135px] w-[30px]" data-name="Background">
      <ArrowRight7F5Fae22E939600B89338293E47Efe68Png2 />
    </div>
  );
}

function ArrowRight7F5Fae22E939600B89338293E47Efe68Png3() {
  return (
    <div
      className="absolute bg-no-repeat bg-size-[100%_100%] bg-top-left left-1/2 size-6 top-1 translate-x-[-50%]"
      data-name="arrow-right.7f5fae22e939600b89338293e47efe68.png"
      style={{ backgroundImage: `url('${imgArrowRight7F5Fae22E939600B89338293E47Efe68Png}')` }}
    />
  );
}

function Background9() {
  return (
    <div className="absolute bg-[#f6f7f9] h-8 left-[846px] top-[135px] w-[30px]" data-name="Background">
      <ArrowRight7F5Fae22E939600B89338293E47Efe68Png3 />
    </div>
  );
}

function RegionChartHighchartsInteractiveChart1() {
  return (
    <div
      className="absolute h-[254px] left-[349px] overflow-clip right-[11px] top-[427px]"
      data-name="Region - Chart. Highcharts interactive chart."
    >
      <Container21 />
      <Container22 />
      <div className="absolute h-[79px] left-0.5 top-[67px] w-[1049.5px]">
        <div className="absolute inset-[-2.53%_-0.19%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1054 83">
            <path
              d={svgPaths.p2c1b2600}
              id="Vector 8"
              stroke="url(#paint0_linear_83_353)"
              strokeLinecap="round"
              strokeWidth="4"
            />
            <defs>
              <linearGradient
                gradientUnits="userSpaceOnUse"
                id="paint0_linear_83_353"
                x1="2"
                x2="1042.5"
                y1="2"
                y2="87.5"
              >
                <stop stopColor="#892DE1" />
                <stop offset="1" stopColor="#1EA863" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[75px] items-center justify-center left-0.5 top-[157px] w-[1049.5px]">
        <div className="flex-none scale-y-[-100%]">
          <div className="h-[75px] relative w-[1049.5px]">
            <div className="absolute inset-[-2.67%_-0.19%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1054 79">
                <path
                  d={svgPaths.p3c1c3580}
                  id="Vector 9"
                  stroke="url(#paint0_linear_83_345)"
                  strokeLinecap="round"
                  strokeWidth="4"
                />
                <defs>
                  <linearGradient
                    gradientUnits="userSpaceOnUse"
                    id="paint0_linear_83_345"
                    x1="2"
                    x2="1042.5"
                    y1="2"
                    y2="87.5"
                  >
                    <stop stopColor="#892DE1" />
                    <stop offset="1" stopColor="#1EA863" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Background8 />
      <Background9 />
    </div>
  );
}

export default function UserAdoptionFunnel() {
  return (
    <div className="bg-[#ffffff] relative size-full" data-name="User adoption funnel">
      <Container20 />
      <div className="absolute flex h-[202.984px] items-center justify-center left-[549px] top-[474px] w-[0px]">
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[203px]">
            <div
              className="absolute bottom-0 left-0 right-0 top-[-1px]"
              style={{ "--stroke-0": "rgba(209, 210, 224, 1)" } as React.CSSProperties}
            >
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                role="presentation"
                viewBox="0 0 203 1"
              >
                <line id="Line 3" stroke="var(--stroke-0, #D1D2E0)" x2="203" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[201.984px] items-center justify-center left-[349px] top-[471px] w-[0px]">
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[202px]">
            <div
              className="absolute bottom-0 left-0 right-0 top-[-1px]"
              style={{ "--stroke-0": "rgba(209, 210, 224, 1)" } as React.CSSProperties}
            >
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                role="presentation"
                viewBox="0 0 202 1"
              >
                <line id="Line 7" stroke="var(--stroke-0, #D1D2E0)" x2="202" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[201.984px] items-center justify-center left-[776px] top-[479px] w-[0px]">
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[202px]">
            <div
              className="absolute bottom-0 left-0 right-0 top-[-1px]"
              style={{ "--stroke-0": "rgba(209, 210, 224, 1)" } as React.CSSProperties}
            >
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                role="presentation"
                viewBox="0 0 202 1"
              >
                <line id="Line 7" stroke="var(--stroke-0, #D1D2E0)" x2="202" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[201.984px] items-center justify-center left-[981px] top-[480px] w-[0px]">
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[202px]">
            <div
              className="absolute bottom-0 left-0 right-0 top-[-1px]"
              style={{ "--stroke-0": "rgba(209, 210, 224, 1)" } as React.CSSProperties}
            >
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                role="presentation"
                viewBox="0 0 202 1"
              >
                <line id="Line 7" stroke="var(--stroke-0, #D1D2E0)" x2="202" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[201.984px] items-center justify-center left-[1205px] top-[480px] w-[0px]">
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[202px]">
            <div
              className="absolute bottom-0 left-0 right-0 top-[-1px]"
              style={{ "--stroke-0": "rgba(209, 210, 224, 1)" } as React.CSSProperties}
            >
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                role="presentation"
                viewBox="0 0 202 1"
              >
                <line id="Line 7" stroke="var(--stroke-0, #D1D2E0)" x2="202" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <RegionChartHighchartsInteractiveChart1 />
    </div>
  );
}