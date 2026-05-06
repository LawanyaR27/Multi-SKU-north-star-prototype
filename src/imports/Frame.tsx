import svgPaths from "./svg-7o5wkst0l5";

function Heading2() {
  return (
    <div className="absolute left-4 overflow-clip size-px top-4" data-name="Heading 2">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[23px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[18px] text-left top-[10.5px] translate-y-[-50%] w-[62.56px]">
        <p className="block leading-[21.6px]">Groups</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div
      className="absolute h-[16.8px] opacity-50 right-0 rounded translate-y-[-50%] w-[77.11px]"
      data-name="Button"
      style={{ top: "calc(50% - 8.5px)" }}
    >
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[16.8px] justify-center leading-[0] left-0 not-italic text-[#5022c3] text-[14px] text-left top-[8.4px] translate-y-[-50%] w-[77.31px]">
        <p className="block leading-[16.8px]">Clear filters</p>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="absolute h-[33.8px] left-4 right-[31px] top-4" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[0px_0px_1px] border-solid inset-0 pointer-events-none"
      />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[14px] text-left top-[8.1px] translate-y-[-50%] w-[54.11px]">
        <p className="block leading-[19.6px]">4 results</p>
      </div>
      <Button />
    </div>
  );
}

function Input() {
  return <div className="absolute bg-[#0075ff] left-0 rounded-[2.5px] size-px top-4" data-name="Input" />;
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

function Svg() {
  return (
    <div className="absolute bg-[#6d28d2] left-0 rounded-sm size-4 top-[18px]" data-name="SVG">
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
    <div className="absolute h-[51.59px] left-4 opacity-50 right-[31px] top-[49.8px]" data-name="Label">
      <Input />
      <Svg />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[25.5px] translate-y-[-50%] w-[53.35px]">
        <p className="block leading-[19.6px]">All users</p>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame1() {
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

function Svg1() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame1 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label1() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[101.39px]" data-name="Label">
      <Input1 />
      <Svg1 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[9.5px] translate-y-[-50%] w-[62.81px]">
        <p className="block leading-[19.6px]">All groups</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="absolute h-[18px] left-[17px] top-[398px] w-[96.98px]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[14px] text-left top-[9px] translate-y-[-50%] w-[97.18px]">
        <p className="[text-decoration-line:underline] [text-decoration-style:solid] [text-underline-position:from-font] block leading-[19.6px]">
          Manage groups
        </p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[93.01px]">
        <p className="block leading-[19.2px]">Engineering</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container />
    </div>
  );
}

function Input2() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame2() {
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

function Svg2() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame2 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[116.81px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[93.01px]">
        <p className="block leading-[19.2px]">Engineering</p>
      </div>
      <Input2 />
      <Svg2 />
    </div>
  );
}

function Svg3() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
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
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button1 />
      <RegionLabel />
      <Svg3 />
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="absolute h-[53.2px] left-[17px] right-[30px] top-[433.9px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container1 />
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[14.58px]">
        <p className="block leading-[19.2px]">IT</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container2 />
    </div>
  );
}

function Input3() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame3() {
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

function Svg4() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame3 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel1() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[38.38px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[14.58px]">
        <p className="block leading-[19.2px]">IT</p>
      </div>
      <Input3 />
      <Svg4 />
    </div>
  );
}

function Svg5() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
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
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button2 />
      <RegionLabel1 />
      <Svg5 />
    </div>
  );
}

function HorizontalBorder2() {
  return (
    <div className="absolute h-[53.2px] left-[17px] right-[30px] top-[487.09px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container3 />
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[48.5px]">
        <p className="block leading-[19.2px]">Public</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container4 />
    </div>
  );
}

function Input4() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame4() {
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
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame4 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel2() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[145.98px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[122.18px]">
        <p className="block leading-[19.2px]">Public speaking</p>
      </div>
      <Input4 />
      <Svg6 />
    </div>
  );
}

function Svg7() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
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
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button3 />
      <RegionLabel2 />
      <Svg7 />
    </div>
  );
}

function HorizontalBorder3() {
  return (
    <div className="absolute h-[53.2px] left-[17px] right-[30px] top-[540.29px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container5 />
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[62.08px]">
        <p className="block leading-[19.2px]">Insights</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container6 />
    </div>
  );
}

function Input5() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame5() {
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

function Svg8() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame5 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel3() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[183.15px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[159.35px]">
        <p className="block leading-[19.2px]">Insights Test Section</p>
      </div>
      <Input5 />
      <Svg8 />
    </div>
  );
}

function Svg9() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button4 />
      <RegionLabel3 />
      <Svg9 />
    </div>
  );
}

function HorizontalBorder4() {
  return (
    <div className="absolute h-[53.2px] left-[17px] right-[30px] top-[593.48px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container7 />
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[29.86px]">
        <p className="block leading-[19.2px]">Abc</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container8 />
    </div>
  );
}

function Input6() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame6() {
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

function Svg10() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame6 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel4() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[53.66px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[29.86px]">
        <p className="block leading-[19.2px]">Abc</p>
      </div>
      <Input6 />
      <Svg10 />
    </div>
  );
}

function Svg11() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button5 />
      <RegionLabel4 />
      <Svg11 />
    </div>
  );
}

function HorizontalBorder5() {
  return (
    <div className="absolute h-[53.2px] left-[17px] right-[30px] top-[646.68px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container9 />
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[55.23px]">
        <p className="block leading-[19.2px]">Review</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container10 />
    </div>
  );
}

function Input7() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame7() {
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

function Svg12() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame7 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel5() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[141.47px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[117.67px]">
        <p className="block leading-[19.2px]">Review Section</p>
      </div>
      <Input7 />
      <Svg12 />
    </div>
  );
}

function Svg13() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button6 />
      <RegionLabel5 />
      <Svg13 />
    </div>
  );
}

function HorizontalBorder6() {
  return (
    <div className="absolute h-[53.2px] left-[17px] right-[30px] top-[699.87px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container11 />
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[59.08px]">
        <p className="block leading-[19.2px]">Section</p>
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container12 />
    </div>
  );
}

function Input8() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame8() {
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

function Svg14() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame8 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel6() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[82.88px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[59.08px]">
        <p className="block leading-[19.2px]">Section</p>
      </div>
      <Input8 />
      <Svg14 />
    </div>
  );
}

function Svg15() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button7 />
      <RegionLabel6 />
      <Svg15 />
    </div>
  );
}

function HorizontalBorder7() {
  return (
    <div className="absolute h-[53.2px] left-[17px] right-[30px] top-[753.07px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container13 />
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[15.875px] text-left top-[9.25px] translate-y-[-50%] w-[31.19px]">
        <p className="block leading-[19.2px]">LQA</p>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container14 />
    </div>
  );
}

function Input9() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame9() {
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

function Svg16() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame9 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel7() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[129.66px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[105.86px]">
        <p className="block leading-[19.2px]">LQA May 2021</p>
      </div>
      <Input9 />
      <Svg16 />
    </div>
  );
}

function Svg17() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button8 />
      <RegionLabel7 />
      <Svg17 />
    </div>
  );
}

function HorizontalBorder8() {
  return (
    <div className="absolute h-[53.2px] left-[17px] right-[30px] top-[806.26px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container15 />
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[92.44px]">
        <p className="block leading-[19.2px]">Localization</p>
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container16 />
    </div>
  );
}

function Input10() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame10() {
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

function Svg18() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame10 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel8() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[142.84px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[119.04px]">
        <p className="block leading-[19.2px]">Localization QA</p>
      </div>
      <Input10 />
      <Svg18 />
    </div>
  );
}

function Svg19() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button9 />
      <RegionLabel8 />
      <Svg19 />
    </div>
  );
}

function HorizontalBorder9() {
  return (
    <div className="absolute h-[53.2px] left-[17px] right-[30px] top-[859.46px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container17 />
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[99.47px]">
        <p className="block leading-[19.2px]">Section_LAQ</p>
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container18 />
    </div>
  );
}

function Input11() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame11() {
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

function Svg20() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame11 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel9() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[158.09px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[134.29px]">
        <p className="block leading-[19.2px]">Section_LAQ Test</p>
      </div>
      <Input11 />
      <Svg20 />
    </div>
  );
}

function Svg21() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button10 />
      <RegionLabel9 />
      <Svg21 />
    </div>
  );
}

function HorizontalBorder10() {
  return (
    <div className="absolute h-[53.2px] left-[17px] right-[30px] top-[912.65px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container19 />
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[23.25px]">
        <p className="block leading-[19.2px]">QA</p>
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container20 />
    </div>
  );
}

function Input12() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame12() {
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

function Svg22() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame12 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel10() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[47.05px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[23.25px]">
        <p className="block leading-[19.2px]">QA</p>
      </div>
      <Input12 />
      <Svg22 />
    </div>
  );
}

function Svg23() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button11 />
      <RegionLabel10 />
      <Svg23 />
    </div>
  );
}

function HorizontalBorder11() {
  return (
    <div className="absolute h-[53.2px] left-[17px] right-[30px] top-[965.85px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container21 />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[17px] top-[349px]">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-[17px] not-italic text-[#2a2b3f] text-[16px] text-left top-[358.6px] translate-y-[-50%] w-[67.47px]">
        <p className="block leading-[19.2px]">Sections</p>
      </div>
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-[17px] not-italic text-[#2a2b3f] text-[14px] text-left top-[387.4px] translate-y-[-50%] w-[194.13px]">
        <p className="block leading-[19.6px]">143 groups are not in a section.</p>
      </div>
      <Link />
      <HorizontalBorder1 />
      <HorizontalBorder2 />
      <HorizontalBorder3 />
      <HorizontalBorder4 />
      <HorizontalBorder5 />
      <HorizontalBorder6 />
      <HorizontalBorder7 />
      <HorizontalBorder8 />
      <HorizontalBorder9 />
      <HorizontalBorder10 />
      <HorizontalBorder11 />
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[15.875px] text-left top-[9.25px] translate-y-[-50%] w-[31.19px]">
        <p className="block leading-[19.2px]">LQA</p>
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container22 />
    </div>
  );
}

function Input13() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame13() {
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

function Svg24() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame13 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel11() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[153.03px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[129.23px]">
        <p className="block leading-[19.2px]">LQA May 2021_id</p>
      </div>
      <Input13 />
      <Svg24 />
    </div>
  );
}

function Svg25() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button12 />
      <RegionLabel11 />
      <Svg25 />
    </div>
  );
}

function HorizontalBorder12() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[902.52px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container23 />
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[92.44px]">
        <p className="block leading-[19.2px]">Localization</p>
      </div>
    </div>
  );
}

function Button13() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container24 />
    </div>
  );
}

function Input14() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame14() {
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

function Svg26() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame14 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel12() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[173.3px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[149.5px]">
        <p className="block leading-[19.2px]">Localization QA - JA</p>
      </div>
      <Input14 />
      <Svg26 />
    </div>
  );
}

function Svg27() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button13 />
      <RegionLabel12 />
      <Svg27 />
    </div>
  );
}

function HorizontalBorder13() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[955.72px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container25 />
    </div>
  );
}

function Container26() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[59.08px]">
        <p className="block leading-[19.2px]">Section</p>
      </div>
    </div>
  );
}

function Button14() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% + 0.005px)" }}
    >
      <Container26 />
    </div>
  );
}

function Input15() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame15() {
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

function Svg28() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame15 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel13() {
  return (
    <div className="absolute h-[39.39px] left-0 top-4 w-[197px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[39.7px] justify-center leading-[19.2px] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[19.85px] translate-y-[-50%] w-[146.42px]">
        <p className="block mb-0">Section for LQA Juy</p>
        <p className="block">2021</p>
      </div>
      <Input15 />
      <Svg28 />
    </div>
  );
}

function Svg29() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute h-[71.39px] left-0 right-0 rounded top-px" data-name="Container">
      <Button14 />
      <RegionLabel13 />
      <Svg29 />
    </div>
  );
}

function HorizontalBorder14() {
  return (
    <div className="absolute h-[72.39px] left-4 right-[31px] top-[938.91px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container27 />
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[58.91px]">
        <p className="block leading-[19.2px]">LQA Juy</p>
      </div>
    </div>
  );
}

function Button15() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container28 />
    </div>
  );
}

function Input16() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame16() {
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

function Svg30() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame16 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel14() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[193.21px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[169.41px]">
        <p className="block leading-[19.2px]">LQA Juy 2021_KO_test</p>
      </div>
      <Input16 />
      <Svg30 />
    </div>
  );
}

function Svg31() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button15 />
      <RegionLabel14 />
      <Svg31 />
    </div>
  );
}

function HorizontalBorder15() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1011.3px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container29 />
    </div>
  );
}

function Container30() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[60.07px]">
        <p className="block leading-[19.2px]">Finance</p>
      </div>
    </div>
  );
}

function Button16() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container30 />
    </div>
  );
}

function Input17() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame17() {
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

function Svg32() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame17 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel15() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[83.87px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[60.07px]">
        <p className="block leading-[19.2px]">Finance</p>
      </div>
      <Input17 />
      <Svg32 />
    </div>
  );
}

function Svg33() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button16 />
      <RegionLabel15 />
      <Svg33 />
    </div>
  );
}

function HorizontalBorder16() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1064.5px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container31 />
    </div>
  );
}

function Container32() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[15.875px] text-left top-[9.25px] translate-y-[-50%] w-[31.19px]">
        <p className="block leading-[19.2px]">LQA</p>
      </div>
    </div>
  );
}

function Button17() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container32 />
    </div>
  );
}

function Input18() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame18() {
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

function Svg34() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame18 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel16() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[175.27px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[151.47px]">
        <p className="block leading-[19.2px]">LQA H1 2022 - zhTW</p>
      </div>
      <Input18 />
      <Svg34 />
    </div>
  );
}

function Svg35() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container33() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button17 />
      <RegionLabel16 />
      <Svg35 />
    </div>
  );
}

function HorizontalBorder17() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1117.7px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container33 />
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[15.875px] text-left top-[9.25px] translate-y-[-50%] w-[31.19px]">
        <p className="block leading-[19.2px]">LQA</p>
      </div>
    </div>
  );
}

function Button18() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container34 />
    </div>
  );
}

function Input19() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame19() {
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

function Svg36() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame19 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel17() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[147.48px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[123.68px]">
        <p className="block leading-[19.2px]">LQA ZHTW 2022</p>
      </div>
      <Input19 />
      <Svg36 />
    </div>
  );
}

function Svg37() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container35() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button18 />
      <RegionLabel17 />
      <Svg37 />
    </div>
  );
}

function HorizontalBorder18() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1170.89px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container35 />
    </div>
  );
}

function Container36() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[56.18px]">
        <p className="block leading-[19.2px]">Testing</p>
      </div>
    </div>
  );
}

function Button19() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container36 />
    </div>
  );
}

function Input20() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame20() {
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

function Svg38() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame20 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel18() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[96.29px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[72.49px]">
        <p className="block leading-[19.2px]">Testing tr</p>
      </div>
      <Input20 />
      <Svg38 />
    </div>
  );
}

function Svg39() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container37() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button19 />
      <RegionLabel18 />
      <Svg39 />
    </div>
  );
}

function HorizontalBorder19() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1224.09px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container37 />
    </div>
  );
}

function Container38() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[92.44px]">
        <p className="block leading-[19.2px]">Localization</p>
      </div>
    </div>
  );
}

function Button20() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container38 />
    </div>
  );
}

function Input21() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame21() {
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

function Svg40() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame21 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel19() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[160.44px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[136.64px]">
        <p className="block leading-[19.2px]">Localization QA IT</p>
      </div>
      <Input21 />
      <Svg40 />
    </div>
  );
}

function Svg41() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container39() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button20 />
      <RegionLabel19 />
      <Svg41 />
    </div>
  );
}

function HorizontalBorder20() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1277.28px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container39 />
    </div>
  );
}

function Container40() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[92.44px]">
        <p className="block leading-[19.2px]">Localization</p>
      </div>
    </div>
  );
}

function Button21() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container40 />
    </div>
  );
}

function Input22() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame22() {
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

function Svg42() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame22 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel20() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[173.45px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[149.65px]">
        <p className="block leading-[19.2px]">Localization QA_DE</p>
      </div>
      <Input22 />
      <Svg42 />
    </div>
  );
}

function Svg43() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container41() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button21 />
      <RegionLabel20 />
      <Svg43 />
    </div>
  );
}

function HorizontalBorder21() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1330.48px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container41 />
    </div>
  );
}

function Container42() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[92.44px]">
        <p className="block leading-[19.2px]">Localization</p>
      </div>
    </div>
  );
}

function Button22() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container42 />
    </div>
  );
}

function Input23() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame23() {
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

function Svg44() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame23 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel21() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[191.41px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[167.61px]">
        <p className="block leading-[19.2px]">Localization QA pt-BR</p>
      </div>
      <Input23 />
      <Svg44 />
    </div>
  );
}

function Svg45() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container43() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button22 />
      <RegionLabel21 />
      <Svg45 />
    </div>
  );
}

function HorizontalBorder22() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1383.67px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container43 />
    </div>
  );
}

function Container44() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[53.68px]">
        <p className="block leading-[19.2px]">LQA H1</p>
      </div>
    </div>
  );
}

function Button23() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container44 />
    </div>
  );
}

function Input24() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame24() {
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

function Svg46() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame24 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel22() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[151.59px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[127.79px]">
        <p className="block leading-[19.2px]">LQA H1 2022_KO</p>
      </div>
      <Input24 />
      <Svg46 />
    </div>
  );
}

function Svg47() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container45() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button23 />
      <RegionLabel22 />
      <Svg47 />
    </div>
  );
}

function HorizontalBorder23() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1436.87px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container45 />
    </div>
  );
}

function Container46() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[88.42px]">
        <p className="block leading-[19.2px]">localization</p>
      </div>
    </div>
  );
}

function Button24() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container46 />
    </div>
  );
}

function Input25() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame25() {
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

function Svg48() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame25 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel23() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[151.69px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[127.89px]">
        <p className="block leading-[19.2px]">localization QA 2</p>
      </div>
      <Input25 />
      <Svg48 />
    </div>
  );
}

function Svg49() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container47() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button24 />
      <RegionLabel23 />
      <Svg49 />
    </div>
  );
}

function HorizontalBorder24() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1490.06px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container47 />
    </div>
  );
}

function Container48() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[55.01px]">
        <p className="block leading-[19.2px]">pipiripi</p>
      </div>
    </div>
  );
}

function Button25() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container48 />
    </div>
  );
}

function Input26() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame26() {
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

function Svg50() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame26 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel24() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[78.81px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[55.01px]">
        <p className="block leading-[19.2px]">pipiripi</p>
      </div>
      <Input26 />
      <Svg50 />
    </div>
  );
}

function Svg51() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container49() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button25 />
      <RegionLabel24 />
      <Svg51 />
    </div>
  );
}

function HorizontalBorder25() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1543.26px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container49 />
    </div>
  );
}

function Container50() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[88.94px]">
        <p className="block leading-[19.2px]">LOC_QA_ID</p>
      </div>
    </div>
  );
}

function Button26() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container50 />
    </div>
  );
}

function Input27() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame27() {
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

function Svg52() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame27 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel25() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[112.74px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[88.94px]">
        <p className="block leading-[19.2px]">LOC_QA_ID</p>
      </div>
      <Input27 />
      <Svg52 />
    </div>
  );
}

function Svg53() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container51() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button26 />
      <RegionLabel25 />
      <Svg53 />
    </div>
  );
}

function HorizontalBorder26() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1596.45px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container51 />
    </div>
  );
}

function Container52() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[15.875px] text-left top-[9.25px] translate-y-[-50%] w-[31.19px]">
        <p className="block leading-[19.2px]">LQA</p>
      </div>
    </div>
  );
}

function Button27() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container52 />
    </div>
  );
}

function Input28() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame28() {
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

function Svg54() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame28 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel26() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[119.88px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[96.08px]">
        <p className="block leading-[19.2px]">LQA H1 2022</p>
      </div>
      <Input28 />
      <Svg54 />
    </div>
  );
}

function Svg55() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container53() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button27 />
      <RegionLabel26 />
      <Svg55 />
    </div>
  );
}

function HorizontalBorder27() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1649.65px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container53 />
    </div>
  );
}

function Container54() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[15.875px] text-left top-[9.25px] translate-y-[-50%] w-[31.19px]">
        <p className="block leading-[19.2px]">LQA</p>
      </div>
    </div>
  );
}

function Button28() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container54 />
    </div>
  );
}

function Input29() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame29() {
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

function Svg56() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame29 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel27() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[114.27px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[90.47px]">
        <p className="block leading-[19.2px]">LQA Test ES</p>
      </div>
      <Input29 />
      <Svg56 />
    </div>
  );
}

function Svg57() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container55() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button28 />
      <RegionLabel27 />
      <Svg57 />
    </div>
  );
}

function HorizontalBorder28() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1702.84px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container55 />
    </div>
  );
}

function Container56() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[15.875px] text-left top-[9.25px] translate-y-[-50%] w-[31.19px]">
        <p className="block leading-[19.2px]">LQA</p>
      </div>
    </div>
  );
}

function Button29() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.005px)" }}
    >
      <Container56 />
    </div>
  );
}

function Input30() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame30() {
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

function Svg58() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame30 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel28() {
  return (
    <div className="absolute h-[39.39px] left-0 top-4 w-[197px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[39.69px] justify-center leading-[19.2px] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[19.84px] translate-y-[-50%] w-[155.82px]">
        <p className="block mb-0">LQA H1 2022 test ru-</p>
        <p className="block">RU</p>
      </div>
      <Input30 />
      <Svg58 />
    </div>
  );
}

function Svg59() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container57() {
  return (
    <div className="absolute h-[71.39px] left-0 right-0 rounded top-px" data-name="Container">
      <Button29 />
      <RegionLabel28 />
      <Svg59 />
    </div>
  );
}

function HorizontalBorder29() {
  return (
    <div className="absolute h-[72.39px] left-4 right-[31px] top-[1756.04px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container57 />
    </div>
  );
}

function Container58() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[53.68px]">
        <p className="block leading-[19.2px]">LQA H1</p>
      </div>
    </div>
  );
}

function Button30() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% + 0.005px)" }}
    >
      <Container58 />
    </div>
  );
}

function Input31() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame31() {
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

function Svg60() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame31 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel29() {
  return (
    <div className="absolute h-[39.39px] left-0 top-4 w-[197px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[39.7px] justify-center leading-[19.2px] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[19.85px] translate-y-[-50%] w-[130.91px]">
        <p className="block mb-0">LQA H1 2022 Test</p>
        <p className="block">section ru-RU</p>
      </div>
      <Input31 />
      <Svg60 />
    </div>
  );
}

function Svg61() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container59() {
  return (
    <div className="absolute h-[71.39px] left-0 right-0 rounded top-px" data-name="Container">
      <Button30 />
      <RegionLabel29 />
      <Svg61 />
    </div>
  );
}

function HorizontalBorder30() {
  return (
    <div className="absolute h-[72.39px] left-4 right-[31px] top-[1828.43px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container59 />
    </div>
  );
}

function Container60() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[34.34px]">
        <p className="block leading-[19.2px]">Blah</p>
      </div>
    </div>
  );
}

function Button31() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container60 />
    </div>
  );
}

function Input32() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame32() {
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

function Svg62() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame32 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel30() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[94.86px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[71.06px]">
        <p className="block leading-[19.2px]">Blah blah</p>
      </div>
      <Input32 />
      <Svg62 />
    </div>
  );
}

function Svg63() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container61() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button31 />
      <RegionLabel30 />
      <Svg63 />
    </div>
  );
}

function HorizontalBorder31() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1900.82px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container61 />
    </div>
  );
}

function Container62() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[28.59px]">
        <p className="block leading-[19.2px]">Org</p>
      </div>
    </div>
  );
}

function Button32() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container62 />
    </div>
  );
}

function Input33() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame33() {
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

function Svg64() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame33 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel31() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[63.15px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[39.35px]">
        <p className="block leading-[19.2px]">Org 1</p>
      </div>
      <Input33 />
      <Svg64 />
    </div>
  );
}

function Svg65() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container63() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button32 />
      <RegionLabel31 />
      <Svg65 />
    </div>
  );
}

function HorizontalBorder32() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[1954.02px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container63 />
    </div>
  );
}

function Container64() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[47.92px]">
        <p className="block leading-[19.2px]">Sandy</p>
      </div>
    </div>
  );
}

function Button33() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container64 />
    </div>
  );
}

function Input34() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame34() {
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

function Svg66() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame34 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel32() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[168.98px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[145.18px]">
        <p className="block leading-[19.2px]">Sandy Test Section</p>
      </div>
      <Input34 />
      <Svg66 />
    </div>
  );
}

function Svg67() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container65() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button33 />
      <RegionLabel32 />
      <Svg67 />
    </div>
  );
}

function HorizontalBorder33() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[2007.21px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container65 />
    </div>
  );
}

function Container66() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[31.93px]">
        <p className="block leading-[19.2px]">Test</p>
      </div>
    </div>
  );
}

function Button34() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.005px)" }}
    >
      <Container66 />
    </div>
  );
}

function Input35() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame35() {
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

function Svg68() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame35 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel33() {
  return (
    <div className="absolute h-[39.39px] left-0 top-4 w-[197px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[39.69px] justify-center leading-[19.2px] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[19.84px] translate-y-[-50%] w-[165.03px]">
        <p className="block mb-0">{`Test section- Ayoola's`}</p>
        <p className="block">groups</p>
      </div>
      <Input35 />
      <Svg68 />
    </div>
  );
}

function Svg69() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container67() {
  return (
    <div className="absolute h-[71.39px] left-0 right-0 rounded top-px" data-name="Container">
      <Button34 />
      <RegionLabel33 />
      <Svg69 />
    </div>
  );
}

function HorizontalBorder34() {
  return (
    <div className="absolute h-[72.39px] left-4 right-[31px] top-[2060.41px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container67 />
    </div>
  );
}

function Container68() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[52.58px]">
        <p className="block leading-[19.2px]">AAAbb</p>
      </div>
    </div>
  );
}

function Button35() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container68 />
    </div>
  );
}

function Input36() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame36() {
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

function Svg70() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame36 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel34() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[76.38px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[52.58px]">
        <p className="block leading-[19.2px]">AAAbb</p>
      </div>
      <Input36 />
      <Svg70 />
    </div>
  );
}

function Svg71() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container69() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button35 />
      <RegionLabel34 />
      <Svg71 />
    </div>
  );
}

function HorizontalBorder35() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[2132.8px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container69 />
    </div>
  );
}

function Container70() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[92.44px]">
        <p className="block leading-[19.2px]">Localization</p>
      </div>
    </div>
  );
}

function Button36() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% + 0.005px)" }}
    >
      <Container70 />
    </div>
  );
}

function Input37() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame37() {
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

function Svg72() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame37 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel35() {
  return (
    <div className="absolute h-[39.39px] left-0 top-4 w-[197px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[39.7px] justify-center leading-[19.2px] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[19.85px] translate-y-[-50%] w-[171.95px]">
        <p className="block mb-0">Localization QA VI Test</p>
        <p className="block">2023</p>
      </div>
      <Input37 />
      <Svg72 />
    </div>
  );
}

function Svg73() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container71() {
  return (
    <div className="absolute h-[71.39px] left-0 right-0 rounded top-px" data-name="Container">
      <Button36 />
      <RegionLabel35 />
      <Svg73 />
    </div>
  );
}

function HorizontalBorder36() {
  return (
    <div className="absolute h-[72.39px] left-4 right-[31px] top-[2185.99px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container71 />
    </div>
  );
}

function Container72() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[92.44px]">
        <p className="block leading-[19.2px]">Localization</p>
      </div>
    </div>
  );
}

function Button37() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container72 />
    </div>
  );
}

function Input38() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame38() {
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

function Svg74() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame38 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel36() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[160.93px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[137.13px]">
        <p className="block leading-[19.2px]">Localization QA VI</p>
      </div>
      <Input38 />
      <Svg74 />
    </div>
  );
}

function Svg75() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container73() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button37 />
      <RegionLabel36 />
      <Svg75 />
    </div>
  );
}

function HorizontalBorder37() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[2258.38px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container73 />
    </div>
  );
}

function Container74() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[63.85px]">
        <p className="block leading-[19.2px]">sdfsdfsf</p>
      </div>
    </div>
  );
}

function Button38() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container74 />
    </div>
  );
}

function Input39() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame39() {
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

function Svg76() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame39 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel37() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[87.65px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[63.85px]">
        <p className="block leading-[19.2px]">sdfsdfsf</p>
      </div>
      <Input39 />
      <Svg76 />
    </div>
  );
}

function Svg77() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container75() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button38 />
      <RegionLabel37 />
      <Svg77 />
    </div>
  );
}

function HorizontalBorder38() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[2311.58px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container75 />
    </div>
  );
}

function Container76() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[15.875px] text-left top-[9.25px] translate-y-[-50%] w-[42.75px]">
        <p className="block leading-[19.2px]">AAAA</p>
      </div>
    </div>
  );
}

function Button39() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container76 />
    </div>
  );
}

function Input40() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame40() {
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

function Svg78() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame40 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel38() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[128.99px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[105.19px]">
        <p className="block leading-[19.2px]">AAAA Section</p>
      </div>
      <Input40 />
      <Svg78 />
    </div>
  );
}

function Svg79() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container77() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button39 />
      <RegionLabel38 />
      <Svg79 />
    </div>
  );
}

function HorizontalBorder39() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[2364.77px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container77 />
    </div>
  );
}

function Container78() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[43.1px]">
        <p className="block leading-[19.2px]">AAAA</p>
      </div>
    </div>
  );
}

function Button40() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container78 />
    </div>
  );
}

function Input41() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame41() {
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

function Svg80() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame41 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel39() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[66.9px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[43.1px]">
        <p className="block leading-[19.2px]">AAAA</p>
      </div>
      <Input41 />
      <Svg80 />
    </div>
  );
}

function Svg81() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container79() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button40 />
      <RegionLabel39 />
      <Svg81 />
    </div>
  );
}

function HorizontalBorder40() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[2417.97px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container79 />
    </div>
  );
}

function Container80() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[15.875px] text-left top-[9.25px] translate-y-[-50%] w-[42.75px]">
        <p className="block leading-[19.2px]">AAAA</p>
      </div>
    </div>
  );
}

function Button41() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container80 />
    </div>
  );
}

function Input42() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame42() {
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

function Svg82() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame42 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel40() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[150.76px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[126.96px]">
        <p className="block leading-[19.2px]">AAAA Section 2?</p>
      </div>
      <Input42 />
      <Svg82 />
    </div>
  );
}

function Svg83() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container81() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button41 />
      <RegionLabel40 />
      <Svg83 />
    </div>
  );
}

function HorizontalBorder41() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[2471.16px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container81 />
    </div>
  );
}

function Container82() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[92.44px]">
        <p className="block leading-[19.2px]">Localization</p>
      </div>
    </div>
  );
}

function Button42() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.005px)" }}
    >
      <Container82 />
    </div>
  );
}

function Input43() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame43() {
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

function Svg84() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame43 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel41() {
  return (
    <div className="absolute h-[39.39px] left-0 top-4 w-[197px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[39.69px] justify-center leading-[19.2px] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[19.84px] translate-y-[-50%] w-[161.29px]">
        <p className="block mb-0">Localization QA 2024</p>
        <p className="block">Q1 RU</p>
      </div>
      <Input43 />
      <Svg84 />
    </div>
  );
}

function Svg85() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container83() {
  return (
    <div className="absolute h-[71.39px] left-0 right-0 rounded top-px" data-name="Container">
      <Button42 />
      <RegionLabel41 />
      <Svg85 />
    </div>
  );
}

function HorizontalBorder42() {
  return (
    <div className="absolute h-[72.39px] left-4 right-[31px] top-[2524.36px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container83 />
    </div>
  );
}

function Container84() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[23.73px]">
        <p className="block leading-[19.2px]">lqa</p>
      </div>
    </div>
  );
}

function Button43() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container84 />
    </div>
  );
}

function Input44() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame44() {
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

function Svg86() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame44 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel42() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[67.92px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[44.12px]">
        <p className="block leading-[19.2px]">lqa h1</p>
      </div>
      <Input44 />
      <Svg86 />
    </div>
  );
}

function Svg87() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container85() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button43 />
      <RegionLabel42 />
      <Svg87 />
    </div>
  );
}

function HorizontalBorder43() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[2596.75px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container85 />
    </div>
  );
}

function Container86() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[15.875px] text-left top-[9.25px] translate-y-[-50%] w-[31.19px]">
        <p className="block leading-[19.2px]">LQA</p>
      </div>
    </div>
  );
}

function Button44() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container86 />
    </div>
  );
}

function Input45() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame45() {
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

function Svg88() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame45 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel43() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[168.91px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[145.11px]">
        <p className="block leading-[19.2px]">LQA H1 2023 group</p>
      </div>
      <Input45 />
      <Svg88 />
    </div>
  );
}

function Svg89() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container87() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button44 />
      <RegionLabel43 />
      <Svg89 />
    </div>
  );
}

function HorizontalBorder44() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[2649.95px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container87 />
    </div>
  );
}

function Container88() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[92.44px]">
        <p className="block leading-[19.2px]">Localization</p>
      </div>
    </div>
  );
}

function Button45() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container88 />
    </div>
  );
}

function Input46() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame46() {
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

function Svg90() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame46 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel44() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[167.97px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[144.17px]">
        <p className="block leading-[19.2px]">Localization QA DE</p>
      </div>
      <Input46 />
      <Svg90 />
    </div>
  );
}

function Svg91() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container89() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button45 />
      <RegionLabel44 />
      <Svg91 />
    </div>
  );
}

function HorizontalBorder45() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[2703.14px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container89 />
    </div>
  );
}

function Container90() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[20.54px]">
        <p className="block leading-[19.2px]">FR</p>
      </div>
    </div>
  );
}

function Button46() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container90 />
    </div>
  );
}

function Input47() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame47() {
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

function Svg92() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame47 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel45() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[70.95px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[47.15px]">
        <p className="block leading-[19.2px]">FR QA</p>
      </div>
      <Input47 />
      <Svg92 />
    </div>
  );
}

function Svg93() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container91() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button46 />
      <RegionLabel45 />
      <Svg93 />
    </div>
  );
}

function HorizontalBorder46() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[2756.34px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container91 />
    </div>
  );
}

function Container92() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[15.875px] text-left top-[9.25px] translate-y-[-50%] w-[31.19px]">
        <p className="block leading-[19.2px]">LQA</p>
      </div>
    </div>
  );
}

function Button47() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container92 />
    </div>
  );
}

function Input48() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame48() {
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

function Svg94() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame48 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel46() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[119.92px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[96.12px]">
        <p className="block leading-[19.2px]">LQA H1 2023</p>
      </div>
      <Input48 />
      <Svg94 />
    </div>
  );
}

function Svg95() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container93() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button47 />
      <RegionLabel46 />
      <Svg95 />
    </div>
  );
}

function HorizontalBorder47() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[2809.53px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container93 />
    </div>
  );
}

function Container94() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[15.875px] text-left top-[9.25px] translate-y-[-50%] w-[63.33px]">
        <p className="block leading-[19.2px]">RO_LQA</p>
      </div>
    </div>
  );
}

function Button48() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container94 />
    </div>
  );
}

function Input49() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame49() {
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

function Svg96() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame49 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel47() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[152.05px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[128.25px]">
        <p className="block leading-[19.2px]">RO_LQA H1 2023</p>
      </div>
      <Input49 />
      <Svg96 />
    </div>
  );
}

function Svg97() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container95() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button48 />
      <RegionLabel47 />
      <Svg97 />
    </div>
  );
}

function HorizontalBorder48() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[2862.73px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container95 />
    </div>
  );
}

function Container96() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[59.08px]">
        <p className="block leading-[19.2px]">Section</p>
      </div>
    </div>
  );
}

function Button49() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container96 />
    </div>
  );
}

function Input50() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame50() {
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

function Svg98() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame50 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel48() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[100.81px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[77.01px]">
        <p className="block leading-[19.2px]">Section IT</p>
      </div>
      <Input50 />
      <Svg98 />
    </div>
  );
}

function Svg99() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container97() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button49 />
      <RegionLabel48 />
      <Svg99 />
    </div>
  );
}

function HorizontalBorder49() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[2915.92px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container97 />
    </div>
  );
}

function Container98() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[15.875px] text-left top-[9.25px] translate-y-[-50%] w-[46.72px]">
        <p className="block leading-[19.2px]">ZHTW</p>
      </div>
    </div>
  );
}

function Button50() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container98 />
    </div>
  );
}

function Input51() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame51() {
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

function Svg100() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame51 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel49() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[113.05px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[89.25px]">
        <p className="block leading-[19.2px]">ZHTW TEST</p>
      </div>
      <Input51 />
      <Svg100 />
    </div>
  );
}

function Svg101() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container99() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button50 />
      <RegionLabel49 />
      <Svg101 />
    </div>
  );
}

function HorizontalBorder50() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[2969.12px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container99 />
    </div>
  );
}

function Container100() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[41.57px]">
        <p className="block leading-[19.2px]">Test2</p>
      </div>
    </div>
  );
}

function Button51() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container100 />
    </div>
  );
}

function Input52() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame52() {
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

function Svg102() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame52 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel50() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[65.37px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[41.57px]">
        <p className="block leading-[19.2px]">Test2</p>
      </div>
      <Input52 />
      <Svg102 />
    </div>
  );
}

function Svg103() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container101() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button51 />
      <RegionLabel50 />
      <Svg103 />
    </div>
  );
}

function HorizontalBorder51() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[3022.31px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container101 />
    </div>
  );
}

function Container102() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[43.82px]">
        <p className="block leading-[19.2px]">rtest1</p>
      </div>
    </div>
  );
}

function Button52() {
  return (
    <div
      className="absolute right-0 rounded size-5 translate-y-[-50%]"
      data-name="Button"
      style={{ top: "calc(50% - 0.01px)" }}
    >
      <Container102 />
    </div>
  );
}

function Input53() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame53() {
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

function Svg104() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame53 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel51() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[67.62px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[43.82px]">
        <p className="block leading-[19.2px]">rtest1</p>
      </div>
      <Input53 />
      <Svg104 />
    </div>
  );
}

function Svg105() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container103() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button52 />
      <RegionLabel51 />
      <Svg105 />
    </div>
  );
}

function HorizontalBorder52() {
  return (
    <div className="absolute h-[53.2px] left-4 right-[31px] top-[3075.51px]" data-name="HorizontalBorder">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container103 />
    </div>
  );
}

function Container104() {
  return (
    <div className="absolute left-0 overflow-clip size-px top-2.5" data-name="Container">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[20.5px] justify-center leading-[0] left-0 not-italic text-[#2a2b3f] text-[16px] text-left top-[9.25px] translate-y-[-50%] w-[41.31px]">
        <p className="block leading-[19.2px]">Pavel</p>
      </div>
    </div>
  );
}

function Button53() {
  return (
    <div className="absolute right-0 rounded size-5 top-1/2 translate-y-[-50%]" data-name="Button">
      <Container104 />
    </div>
  );
}

function Input54() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-0" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame54() {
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

function Svg106() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-0.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame54 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function RegionLabel52() {
  return (
    <div className="absolute h-[20.2px] left-0 top-4 w-[173.33px]" data-name="Region → Label">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[16px] text-left top-[10.6px] translate-y-[-50%] w-[149.53px]">
        <p className="block leading-[19.2px]">Pavel test section11</p>
      </div>
      <Input54 />
      <Svg106 />
    </div>
  );
}

function Svg107() {
  return (
    <div className="absolute left-[213px] size-5 top-4" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="icon-expand">
          <path d={svgPaths.p2f7bc580} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container105() {
  return (
    <div className="absolute h-[52.2px] left-0 right-0 rounded top-px" data-name="Container">
      <Button53 />
      <RegionLabel52 />
      <Svg107 />
    </div>
  );
}

function Border() {
  return (
    <div className="absolute h-[54.2px] left-4 right-[31px] top-[3128.7px]" data-name="Border">
      <div
        aria-hidden="true"
        className="absolute border-[#d1d2e0] border-[1px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container105 />
    </div>
  );
}

function Link1() {
  return (
    <div className="absolute h-[18px] left-4 top-[3265.39px] w-[96.98px]" data-name="Link">
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-0 not-italic text-[#6d28d2] text-[14px] text-left top-[9px] translate-y-[-50%] w-[97.18px]">
        <p className="[text-decoration-line:underline] [text-decoration-style:solid] [text-underline-position:from-font] block leading-[19.6px]">
          Manage groups
        </p>
      </div>
    </div>
  );
}

function Input55() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame55() {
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

function Svg108() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame55 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label2() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3301.29px]" data-name="Label">
      <Input55 />
      <Svg108 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[15.13px]">
        <p className="block leading-[19.6px]">{`;'..,`}</p>
      </div>
    </div>
  );
}

function Input56() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame56() {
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

function Svg109() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame56 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label3() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3336.88px]" data-name="Label">
      <Input56 />
      <Svg109 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[3.91px]">
        <p className="block leading-[19.6px]">!</p>
      </div>
    </div>
  );
}

function Input57() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame57() {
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

function Svg110() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame57 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label4() {
  return (
    <div className="absolute h-[55.19px] left-4 right-[31px] top-[3372.48px]" data-name="Label">
      <Input57 />
      <Svg110 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[37.59px] justify-center leading-[19.6px] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[27.3px] translate-y-[-50%] w-[152.4px]">
        <p className="block mb-0">[DO NOT MODIFY] Drive</p>
        <p className="block">Learning Engineers</p>
      </div>
    </div>
  );
}

function Input58() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame58() {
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

function Svg111() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame58 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label5() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3427.66px]" data-name="Label">
      <Input58 />
      <Svg111 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[36.15px]">
        <p className="block leading-[19.6px]">AAAA</p>
      </div>
    </div>
  );
}

function Input59() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame59() {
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

function Svg112() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame59 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label6() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3463.26px]" data-name="Label">
      <Input59 />
      <Svg112 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[18.7px]">
        <p className="block leading-[19.6px]">BA</p>
      </div>
    </div>
  );
}

function Input60() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame60() {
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

function Svg113() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame60 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label7() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3498.85px]" data-name="Label">
      <Input60 />
      <Svg113 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[172.78px]">
        <p className="block leading-[19.6px]">badge-issuance-test-group</p>
      </div>
    </div>
  );
}

function Input61() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame61() {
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

function Svg114() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame61 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label8() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3534.45px]" data-name="Label">
      <Input61 />
      <Svg114 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[53.65px]">
        <p className="block leading-[19.6px]">blahblah</p>
      </div>
    </div>
  );
}

function Input62() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame62() {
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

function Svg115() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame62 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label9() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3570.04px]" data-name="Label">
      <Input62 />
      <Svg115 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[32.08px]">
        <p className="block leading-[19.6px]">boop</p>
      </div>
    </div>
  );
}

function Input63() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame63() {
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

function Svg116() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame63 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label10() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3605.63px]" data-name="Label">
      <Input63 />
      <Svg116 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[129.04px]">
        <p className="block leading-[19.6px]">Bulk testing Group 2</p>
      </div>
    </div>
  );
}

function Input64() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame64() {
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

function Svg117() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame64 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label11() {
  return (
    <div className="absolute h-[55.19px] left-4 right-[31px] top-[3641.23px]" data-name="Label">
      <Input64 />
      <Svg117 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[37.59px] justify-center leading-[19.6px] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[27.3px] translate-y-[-50%] w-[187.9px]">
        <p className="block mb-0">{`Camila's group - do not delete`}</p>
        <p className="block">active challenge</p>
      </div>
    </div>
  );
}

function Input65() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame65() {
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

function Svg118() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame65 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label12() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3696.41px]" data-name="Label">
      <Input65 />
      <Svg118 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[87.91px]">
        <p className="block leading-[19.6px]">{`Claire's Group`}</p>
      </div>
    </div>
  );
}

function Input66() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame66() {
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

function Svg119() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame66 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label13() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3732.01px]" data-name="Label">
      <Input66 />
      <Svg119 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[85.51px]">
        <p className="block leading-[19.6px]">Cohort Group</p>
      </div>
    </div>
  );
}

function Input67() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame67() {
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

function Svg120() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame67 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label14() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3767.6px]" data-name="Label">
      <Input67 />
      <Svg120 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[77.75px]">
        <p className="block leading-[19.6px]">comms_test</p>
      </div>
    </div>
  );
}

function Input68() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame68() {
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

function Svg121() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame68 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label15() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3803.2px]" data-name="Label">
      <Input68 />
      <Svg121 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[28.81px]">
        <p className="block leading-[19.6px]">Cool</p>
      </div>
    </div>
  );
}

function Input69() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame69() {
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

function Svg122() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame69 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label16() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3838.79px]" data-name="Label">
      <Input69 />
      <Svg122 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[47.68px]">
        <p className="block leading-[19.6px]">Create1</p>
      </div>
    </div>
  );
}

function Input70() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame70() {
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

function Svg123() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame70 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label17() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3874.38px]" data-name="Label">
      <Input70 />
      <Svg123 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[106.65px]">
        <p className="block leading-[19.6px]">Cris and only cris</p>
      </div>
    </div>
  );
}

function Input71() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame71() {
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

function Svg124() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame71 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label18() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3909.98px]" data-name="Label">
      <Input71 />
      <Svg124 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[125.11px]">
        <p className="block leading-[19.6px]">cris auto assign test</p>
      </div>
    </div>
  );
}

function Input72() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame72() {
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

function Svg125() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame72 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label19() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3945.57px]" data-name="Label">
      <Input72 />
      <Svg125 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[54.15px]">
        <p className="block leading-[19.6px]">davetest</p>
      </div>
    </div>
  );
}

function Input73() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame73() {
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

function Svg126() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame73 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label20() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[3981.16px]" data-name="Label">
      <Input73 />
      <Svg126 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[48.83px]">
        <p className="block leading-[19.6px]">dddddd</p>
      </div>
    </div>
  );
}

function Input74() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame74() {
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

function Svg127() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame74 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label21() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4016.76px]" data-name="Label">
      <Input74 />
      <Svg127 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[65.68px]">
        <p className="block leading-[19.6px]">dflkgjdlşfk</p>
      </div>
    </div>
  );
}

function Input75() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame75() {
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

function Svg128() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame75 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label22() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4052.35px]" data-name="Label">
      <Input75 />
      <Svg128 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[86.9px]">
        <p className="block leading-[19.6px]">Drive learning</p>
      </div>
    </div>
  );
}

function Input76() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame76() {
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

function Svg129() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame76 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label23() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4087.95px]" data-name="Label">
      <Input76 />
      <Svg129 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[107.15px]">
        <p className="block leading-[19.6px]">Dublin Engineers</p>
      </div>
    </div>
  );
}

function Input77() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame77() {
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

function Svg130() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame77 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label24() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4123.54px]" data-name="Label">
      <Input77 />
      <Svg130 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[19.93px]">
        <p className="block leading-[19.6px]">erc</p>
      </div>
    </div>
  );
}

function Input78() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame78() {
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

function Svg131() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame78 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label25() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4159.13px]" data-name="Label">
      <Input78 />
      <Svg131 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[96.33px]">
        <p className="block leading-[19.6px]">Example Group</p>
      </div>
    </div>
  );
}

function Input79() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame79() {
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

function Svg132() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame79 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label26() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4194.73px]" data-name="Label">
      <Input79 />
      <Svg132 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[13.891px] text-left top-[17.5px] translate-y-[-50%] w-[583.76px]">
        <p className="block leading-[19.6px]">
          fasfsafsafsafsafsafsafsafsafsafsafsafsafsafsafsafsafsafsafsafsafsafsafsafsafsafsafsafsafsafsa
        </p>
      </div>
    </div>
  );
}

function Input80() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame80() {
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

function Svg133() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame80 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label27() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4230.32px]" data-name="Label">
      <Input80 />
      <Svg133 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[55.91px]">
        <p className="block leading-[19.6px]">fdfdfdfdf</p>
      </div>
    </div>
  );
}

function Input81() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame81() {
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

function Svg134() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame81 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label28() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4265.91px]" data-name="Label">
      <Input81 />
      <Svg134 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[100.85px]">
        <p className="block leading-[19.6px]">Francesco test6</p>
      </div>
    </div>
  );
}

function Input82() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame82() {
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

function Svg135() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame82 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label29() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4301.51px]" data-name="Label">
      <Input82 />
      <Svg135 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[134.1px]">
        <p className="block leading-[19.6px]">GA Create Group test</p>
      </div>
    </div>
  );
}

function Input83() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame83() {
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

function Svg136() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame83 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label30() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4337.1px]" data-name="Label">
      <Input83 />
      <Svg136 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[100.43px]">
        <p className="block leading-[19.6px]">Gabi Test Group</p>
      </div>
    </div>
  );
}

function Input84() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame84() {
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

function Svg137() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame84 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label31() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4372.7px]" data-name="Label">
      <Input84 />
      <Svg137 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[70.76px]">
        <p className="block leading-[19.6px]">GI test new</p>
      </div>
    </div>
  );
}

function Input85() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame85() {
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

function Svg138() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame85 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label32() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4408.29px]" data-name="Label">
      <Input85 />
      <Svg138 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[82.1px]">
        <p className="block leading-[19.6px]">Globalisation</p>
      </div>
    </div>
  );
}

function Input86() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame86() {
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

function Svg139() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame86 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label33() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4443.88px]" data-name="Label">
      <Input86 />
      <Svg139 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[45.73px]">
        <p className="block leading-[19.6px]">group 1</p>
      </div>
    </div>
  );
}

function Input87() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame87() {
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

function Svg140() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame87 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label34() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4479.48px]" data-name="Label">
      <Input87 />
      <Svg140 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[150.25px]">
        <p className="block leading-[19.6px]">group without emoji 123</p>
      </div>
    </div>
  );
}

function Input88() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame88() {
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

function Svg141() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame88 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label35() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4515.07px]" data-name="Label">
      <Input88 />
      <Svg141 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[44.45px]">
        <p className="block leading-[19.6px]">Group1</p>
      </div>
    </div>
  );
}

function Input89() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame89() {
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

function Svg142() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame89 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label36() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4550.66px]" data-name="Label">
      <Input89 />
      <Svg142 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[26.25px]">
        <p className="block leading-[19.6px]">grtn</p>
      </div>
    </div>
  );
}

function Input90() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame90() {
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

function Svg143() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame90 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label37() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4586.26px]" data-name="Label">
      <Input90 />
      <Svg143 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[62.83px]">
        <p className="block leading-[19.6px]">Gryffindor</p>
      </div>
    </div>
  );
}

function Input91() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame91() {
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

function Svg144() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame91 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label38() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4621.85px]" data-name="Label">
      <Input91 />
      <Svg144 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[30.33px]">
        <p className="block leading-[19.6px]">hello</p>
      </div>
    </div>
  );
}

function Input92() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame92() {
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

function Svg145() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame92 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label39() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4657.45px]" data-name="Label">
      <Input92 />
      <Svg145 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[60.76px]">
        <p className="block leading-[19.6px]">Hogwarts</p>
      </div>
    </div>
  );
}

function Input93() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame93() {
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

function Svg146() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame93 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label40() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4693.04px]" data-name="Label">
      <Input93 />
      <Svg146 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[50.93px]">
        <p className="block leading-[19.6px]">Inis Test</p>
      </div>
    </div>
  );
}

function Input94() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame94() {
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

function Svg147() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame94 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label41() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4728.63px]" data-name="Label">
      <Input94 />
      <Svg147 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[49.41px]">
        <p className="block leading-[19.6px]">insights</p>
      </div>
    </div>
  );
}

function Input95() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame95() {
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

function Svg148() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame95 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label42() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4764.23px]" data-name="Label">
      <Input95 />
      <Svg148 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[114.86px]">
        <p className="block leading-[19.6px]">insights engineers</p>
      </div>
    </div>
  );
}

function Input96() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame96() {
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

function Svg149() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame96 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label43() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4799.82px]" data-name="Label">
      <Input96 />
      <Svg149 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[124.29px]">
        <p className="block leading-[19.6px]">Jacek Test Group 01</p>
      </div>
    </div>
  );
}

function Input97() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame97() {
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

function Svg150() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame97 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label44() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4835.41px]" data-name="Label">
      <Input97 />
      <Svg150 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[15.16px]">
        <p className="block leading-[19.6px]">jbl</p>
      </div>
    </div>
  );
}

function Input98() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame98() {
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

function Svg151() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame98 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label45() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4871.01px]" data-name="Label">
      <Input98 />
      <Svg151 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[43.33px]">
        <p className="block leading-[19.6px]">JH test</p>
      </div>
    </div>
  );
}

function Input99() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame99() {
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

function Svg152() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame99 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label46() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4906.6px]" data-name="Label">
      <Input99 />
      <Svg152 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[66.81px]">
        <p className="block leading-[19.6px]">joao group</p>
      </div>
    </div>
  );
}

function Input100() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame100() {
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

function Svg153() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame100 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label47() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4942.2px]" data-name="Label">
      <Input100 />
      <Svg153 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[94.26px]">
        <p className="block leading-[19.6px]">joao test group</p>
      </div>
    </div>
  );
}

function Input101() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame101() {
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

function Svg154() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame101 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label48() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[4977.79px]" data-name="Label">
      <Input101 />
      <Svg154 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[144.06px]">
        <p className="block leading-[19.6px]">Just another test group</p>
      </div>
    </div>
  );
}

function Input102() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame102() {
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

function Svg155() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame102 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label49() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5013.38px]" data-name="Label">
      <Input102 />
      <Svg155 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[428.48px]">
        <p className="block leading-[19.6px]">kasdfljkadsnf;kajsdhflkjahdflkjadsfasdfaddfafdasdfasdfasdfasdfsasd</p>
      </div>
    </div>
  );
}

function Input103() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame103() {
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

function Svg156() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame103 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label50() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5048.98px]" data-name="Label">
      <Input103 />
      <Svg156 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[49.83px]">
        <p className="block leading-[19.6px]">Kashish</p>
      </div>
    </div>
  );
}

function Input104() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame104() {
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

function Svg157() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame104 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label51() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5084.57px]" data-name="Label">
      <Input104 />
      <Svg157 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[118.85px]">
        <p className="block leading-[19.6px]">Kashish Test group</p>
      </div>
    </div>
  );
}

function Input105() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame105() {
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

function Svg158() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame105 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label52() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5120.16px]" data-name="Label">
      <Input105 />
      <Svg158 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[102.11px]">
        <p className="block leading-[19.6px]">Katie Test group</p>
      </div>
    </div>
  );
}

function Input106() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame106() {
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

function Svg159() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame106 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label53() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5155.76px]" data-name="Label">
      <Input106 />
      <Svg159 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[114.4px]">
        <p className="block leading-[19.6px]">Killians new group</p>
      </div>
    </div>
  );
}

function Input107() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame107() {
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

function Svg160() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame107 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label54() {
  return (
    <div className="absolute h-[113.97px] left-4 right-[31px] top-[5191.35px]" data-name="Label">
      <Input107 />
      <Svg160 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[96.38px] justify-center leading-[19.6px] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[56.69px] translate-y-[-50%] w-[206.33px]">
        <p className="block mb-0">klmdaklsdmk lkmsalkmasdlkmas</p>
        <p className="block mb-0">lksmdlkamsdlkasndlk</p>
        <p className="block mb-0">mlaksmdlkamdlkasmdl</p>
        <p className="block mb-0">lkasmdlkamdlkasmdl</p>
        <p className="block">maslkmalskdm</p>
      </div>
    </div>
  );
}

function Input108() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame108() {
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

function Svg161() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame108 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label55() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5305.32px]" data-name="Label">
      <Input108 />
      <Svg161 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[10.95px]">
        <p className="block leading-[19.6px]">la</p>
      </div>
    </div>
  );
}

function Input109() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame109() {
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

function Svg162() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame109 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label56() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5340.91px]" data-name="Label">
      <Input109 />
      <Svg162 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[74.78px]">
        <p className="block leading-[19.6px]">LargeGroup</p>
      </div>
    </div>
  );
}

function Input110() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame110() {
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

function Svg163() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame110 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label57() {
  return (
    <div className="absolute h-[74.78px] left-4 right-[31px] top-[5376.51px]" data-name="Label">
      <Input110 />
      <Svg163 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[57.19px] justify-center leading-[19.6px] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[37.09px] translate-y-[-50%] w-[178.93px]">
        <p className="block mb-0">Learning Insights - Managed</p>
        <p className="block mb-0">Learning test group DO NOT</p>
        <p className="block">MODIFY</p>
      </div>
    </div>
  );
}

function Input111() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame111() {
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

function Svg164() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame111 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label58() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5451.29px]" data-name="Label">
      <Input111 />
      <Svg164 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[71.66px]">
        <p className="block leading-[19.6px]">license test</p>
      </div>
    </div>
  );
}

function Input112() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame112() {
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

function Svg165() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame112 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label59() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5486.88px]" data-name="Label">
      <Input112 />
      <Svg165 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[25.83px]">
        <p className="block leading-[19.6px]">Lies</p>
      </div>
    </div>
  );
}

function Input113() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame113() {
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

function Svg166() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame113 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label60() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5522.48px]" data-name="Label">
      <Input113 />
      <Svg166 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[170.44px]">
        <p className="block leading-[19.6px]">Lorem ipsum dolor sit amet</p>
      </div>
    </div>
  );
}

function Input114() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame114() {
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

function Svg167() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame114 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label61() {
  return (
    <div className="absolute h-[55.19px] left-4 right-[31px] top-[5558.07px]" data-name="Label">
      <Input114 />
      <Svg167 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[37.59px] justify-center leading-[19.6px] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[27.3px] translate-y-[-50%] w-[173.78px]">
        <p className="block mb-0">Lorem ipsum dolor sit amet,</p>
        <p className="block">consectetur</p>
      </div>
    </div>
  );
}

function Input115() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame115() {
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

function Svg168() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame115 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label62() {
  return (
    <div className="absolute h-[55.19px] left-4 right-[31px] top-[5613.26px]" data-name="Label">
      <Input115 />
      <Svg168 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[37.59px] justify-center leading-[19.6px] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[27.3px] translate-y-[-50%] w-[173.78px]">
        <p className="block mb-0">Lorem ipsum dolor sit amet,</p>
        <p className="block">consectetur adipiscing</p>
      </div>
    </div>
  );
}

function Input116() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame116() {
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

function Svg169() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame116 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label63() {
  return (
    <div className="absolute h-[55.19px] left-4 right-[31px] top-[5668.45px]" data-name="Label">
      <Input116 />
      <Svg169 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[37.59px] justify-center leading-[19.6px] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[27.3px] translate-y-[-50%] w-[173.78px]">
        <p className="block mb-0">Lorem ipsum dolor sit amet,</p>
        <p className="block">consectetur adipiscing elit</p>
      </div>
    </div>
  );
}

function Input117() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame117() {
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

function Svg170() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame117 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label64() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5723.63px]" data-name="Label">
      <Input117 />
      <Svg170 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[26.66px]">
        <p className="block leading-[19.6px]">LQA</p>
      </div>
    </div>
  );
}

function Input118() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame118() {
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

function Svg171() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame118 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label65() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5759.23px]" data-name="Label">
      <Input118 />
      <Svg171 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[82.35px]">
        <p className="block leading-[19.6px]">LQA H1 2022</p>
      </div>
    </div>
  );
}

function Input119() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame119() {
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

function Svg172() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame119 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label66() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5794.82px]" data-name="Label">
      <Input119 />
      <Svg172 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[97.38px]">
        <p className="block leading-[19.6px]">LQA H1 2022 IT</p>
      </div>
    </div>
  );
}

function Input120() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame120() {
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

function Svg173() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame120 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label67() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5830.41px]" data-name="Label">
      <Input120 />
      <Svg173 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[97.41px]">
        <p className="block leading-[19.6px]">LQA H1 2023 IT</p>
      </div>
    </div>
  );
}

function Input121() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame121() {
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

function Svg174() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame121 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label68() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5866.01px]" data-name="Label">
      <Input121 />
      <Svg174 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[95.44px]">
        <p className="block leading-[19.6px]">LQA H1 2023_1</p>
      </div>
    </div>
  );
}

function Input122() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame122() {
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

function Svg175() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame122 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label69() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5901.6px]" data-name="Label">
      <Input122 />
      <Svg175 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[82.25px]">
        <p className="block leading-[19.6px]">LQA H1 2024</p>
      </div>
    </div>
  );
}

function Input123() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame123() {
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

function Svg176() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame123 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label70() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5937.2px]" data-name="Label">
      <Input123 />
      <Svg176 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[138.78px]">
        <p className="block leading-[19.6px]">LQA May 2021_fr_test</p>
      </div>
    </div>
  );
}

function Input124() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame124() {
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

function Svg177() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame124 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label71() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[5972.79px]" data-name="Label">
      <Input124 />
      <Svg177 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[37.85px]">
        <p className="block leading-[19.6px]">LS GT</p>
      </div>
    </div>
  );
}

function Input125() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame125() {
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

function Svg178() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame125 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label72() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6008.38px]" data-name="Label">
      <Input125 />
      <Svg178 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[54.35px]">
        <p className="block leading-[19.6px]">Luiz Test</p>
      </div>
    </div>
  );
}

function Input126() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame126() {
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

function Svg179() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame126 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label73() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6043.98px]" data-name="Label">
      <Input126 />
      <Svg179 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[56.9px]">
        <p className="block leading-[19.6px]">MarkTest</p>
      </div>
    </div>
  );
}

function Input127() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame127() {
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

function Svg180() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame127 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label74() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6079.57px]" data-name="Label">
      <Input127 />
      <Svg180 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[170.06px]">
        <p className="block leading-[19.6px]">Martin testing empty group</p>
      </div>
    </div>
  );
}

function Input128() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame128() {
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

function Svg181() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame128 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label75() {
  return (
    <div className="absolute h-[55.19px] left-4 right-[31px] top-[6115.16px]" data-name="Label">
      <Input128 />
      <Svg181 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[37.6px] justify-center leading-[19.6px] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[27.3px] translate-y-[-50%] w-[166.72px]">
        <p className="block mb-0">{`Me, myself & Camila - dont`}</p>
        <p className="block">delete challenge</p>
      </div>
    </div>
  );
}

function Input129() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame129() {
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

function Svg182() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame129 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label76() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6170.35px]" data-name="Label">
      <Input129 />
      <Svg182 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[110.47px]">
        <p className="block leading-[19.6px]">Me,you,them;they</p>
      </div>
    </div>
  );
}

function Input130() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame130() {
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

function Svg183() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame130 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label77() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6205.95px]" data-name="Label">
      <Input130 />
      <Svg183 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[178.7px]">
        <p className="block leading-[19.6px]">merchandising management</p>
      </div>
    </div>
  );
}

function Input131() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame131() {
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

function Svg184() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame131 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label78() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6241.54px]" data-name="Label">
      <Input131 />
      <Svg184 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[64.76px]">
        <p className="block leading-[19.6px]">Mobile QA</p>
      </div>
    </div>
  );
}

function Input132() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame132() {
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

function Svg185() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame132 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label79() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6277.13px]" data-name="Label">
      <Input132 />
      <Svg185 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[99.33px]">
        <p className="block leading-[19.6px]">MultiSKu Group</p>
      </div>
    </div>
  );
}

function Input133() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame133() {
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

function Svg186() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame133 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label80() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6312.73px]" data-name="Label">
      <Input133 />
      <Svg186 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[150.45px]">
        <p className="block leading-[19.6px]">New Bulk Testing Group</p>
      </div>
    </div>
  );
}

function Input134() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame134() {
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

function Svg187() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame134 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label81() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6348.32px]" data-name="Label">
      <Input134 />
      <Svg187 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[65.98px]">
        <p className="block leading-[19.6px]">new group</p>
      </div>
    </div>
  );
}

function Input135() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame135() {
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

function Svg188() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame135 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label82() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6383.91px]" data-name="Label">
      <Input135 />
      <Svg188 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[146.19px]">
        <p className="block leading-[19.6px]">New Group GA Created</p>
      </div>
    </div>
  );
}

function Input136() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame136() {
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

function Svg189() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame136 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label83() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6419.51px]" data-name="Label">
      <Input136 />
      <Svg189 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[84.04px]">
        <p className="block leading-[19.6px]">new groupish</p>
      </div>
    </div>
  );
}

function Input137() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame137() {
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

function Svg190() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame137 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label84() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6455.1px]" data-name="Label">
      <Input137 />
      <Svg190 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[128.58px]">
        <p className="block leading-[19.6px]">New selection group</p>
      </div>
    </div>
  );
}

function Input138() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame138() {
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

function Svg191() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame138 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label85() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6490.7px]" data-name="Label">
      <Input138 />
      <Svg191 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[104.65px]">
        <p className="block leading-[19.6px]">newestest group</p>
      </div>
    </div>
  );
}

function Input139() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame139() {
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

function Svg192() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame139 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label86() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6526.29px]" data-name="Label">
      <Input139 />
      <Svg192 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[118.91px]">
        <p className="block leading-[19.6px]">Nishma Test Group</p>
      </div>
    </div>
  );
}

function Input140() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame140() {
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

function Svg193() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame140 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label87() {
  return (
    <div className="absolute h-[55.19px] left-4 right-[31px] top-[6561.88px]" data-name="Label">
      <Input140 />
      <Svg193 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[37.6px] justify-center leading-[19.6px] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[27.3px] translate-y-[-50%] w-[154.54px]">
        <p className="block mb-0">OSR-372 test LAS group</p>
        <p className="block">consumption</p>
      </div>
    </div>
  );
}

function Input141() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame141() {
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

function Svg194() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame141 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label88() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6617.07px]" data-name="Label">
      <Input141 />
      <Svg194 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[59.9px]">
        <p className="block leading-[19.6px]">OSR-802</p>
      </div>
    </div>
  );
}

function Input142() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame142() {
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

function Svg195() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame142 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label89() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6652.66px]" data-name="Label">
      <Input142 />
      <Svg195 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[62.98px]">
        <p className="block leading-[19.6px]">Our group</p>
      </div>
    </div>
  );
}

function Input143() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame143() {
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

function Svg196() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame143 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label90() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6688.26px]" data-name="Label">
      <Input143 />
      <Svg196 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[86.35px]">
        <p className="block leading-[19.6px]">{`Paula's Group`}</p>
      </div>
    </div>
  );
}

function Input144() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame144() {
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

function Svg197() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame144 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label91() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6723.85px]" data-name="Label">
      <Input144 />
      <Svg197 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[110.15px]">
        <p className="block leading-[19.6px]">PavolDemoGroup</p>
      </div>
    </div>
  );
}

function Input145() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame145() {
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

function Svg198() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame145 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label92() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6759.45px]" data-name="Label">
      <Input145 />
      <Svg198 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[151.04px]">
        <p className="block leading-[19.6px]">PM and PMM test group</p>
      </div>
    </div>
  );
}

function Input146() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame146() {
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

function Svg199() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame146 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label93() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6795.04px]" data-name="Label">
      <Input146 />
      <Svg199 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[100.81px]">
        <p className="block leading-[19.6px]">Possible UB Pro</p>
      </div>
    </div>
  );
}

function Input147() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame147() {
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

function Svg200() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame147 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label94() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6830.63px]" data-name="Label">
      <Input147 />
      <Svg200 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[129.08px]">
        <p className="block leading-[19.6px]">Product Engineering</p>
      </div>
    </div>
  );
}

function Input148() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame148() {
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

function Svg201() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame148 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label95() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6866.23px]" data-name="Label">
      <Input148 />
      <Svg201 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[78.69px]">
        <p className="block leading-[19.6px]">ProRolePath</p>
      </div>
    </div>
  );
}

function Input149() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame149() {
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

function Svg202() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame149 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label96() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6901.82px]" data-name="Label">
      <Input149 />
      <Svg202 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[155.69px]">
        <p className="block leading-[19.6px]">PT-BR LQA Testing 2024</p>
      </div>
    </div>
  );
}

function Input150() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame150() {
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

function Svg203() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame150 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label97() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6937.41px]" data-name="Label">
      <Input150 />
      <Svg203 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[53.4px]">
        <p className="block leading-[19.6px]">QA IT 22</p>
      </div>
    </div>
  );
}

function Input151() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame151() {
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

function Svg204() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame151 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label98() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[6973.01px]" data-name="Label">
      <Input151 />
      <Svg204 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[99.63px]">
        <p className="block leading-[19.6px]">Rachit Test CSV</p>
      </div>
    </div>
  );
}

function Input152() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame152() {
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

function Svg205() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame152 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label99() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7008.6px]" data-name="Label">
      <Input152 />
      <Svg205 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[115.28px]">
        <p className="block leading-[19.6px]">Reactivated Test 4</p>
      </div>
    </div>
  );
}

function Input153() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame153() {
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

function Svg206() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame153 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label100() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7044.2px]" data-name="Label">
      <Input153 />
      <Svg206 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[29.33px]">
        <p className="block leading-[19.6px]">SAIL</p>
      </div>
    </div>
  );
}

function Input154() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame154() {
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

function Svg207() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame154 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label101() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7079.79px]" data-name="Label">
      <Input154 />
      <Svg207 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[101.47px]">
        <p className="block leading-[19.6px]">Sales - Australia</p>
      </div>
    </div>
  );
}

function Input155() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame155() {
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

function Svg208() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame155 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label102() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7115.38px]" data-name="Label">
      <Input155 />
      <Svg208 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[85.51px]">
        <p className="block leading-[19.6px]">sample group</p>
      </div>
    </div>
  );
}

function Input156() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame156() {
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

function Svg209() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame156 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label103() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7150.98px]" data-name="Label">
      <Input156 />
      <Svg209 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[50.56px]">
        <p className="block leading-[19.6px]">samtest</p>
      </div>
    </div>
  );
}

function Input157() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame157() {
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

function Svg210() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame157 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label104() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7186.57px]" data-name="Label">
      <Input157 />
      <Svg210 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[116.23px]">
        <p className="block leading-[19.6px]">{`Sandy's test group`}</p>
      </div>
    </div>
  );
}

function Input158() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame158() {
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

function Svg211() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame158 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label105() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7222.16px]" data-name="Label">
      <Input158 />
      <Svg211 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[136.95px]">
        <p className="block leading-[19.6px]">Sandyland Test Group</p>
      </div>
    </div>
  );
}

function Input159() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame159() {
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

function Svg212() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame159 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label106() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7257.76px]" data-name="Label">
      <Input159 />
      <Svg212 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[24.75px]">
        <p className="block leading-[19.6px]">srdf</p>
      </div>
    </div>
  );
}

function Input160() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame160() {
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

function Svg213() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame160 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label107() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7293.35px]" data-name="Label">
      <Input160 />
      <Svg213 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[99.73px]">
        <p className="block leading-[19.6px]">Team Team Hub</p>
      </div>
    </div>
  );
}

function Input161() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame161() {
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

function Svg214() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame161 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label108() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7328.95px]" data-name="Label">
      <Input161 />
      <Svg214 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[156.16px]">
        <p className="block leading-[19.6px]">team-badge-assignment</p>
      </div>
    </div>
  );
}

function Input162() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame162() {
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

function Svg215() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame162 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label109() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7364.54px]" data-name="Label">
      <Input162 />
      <Svg215 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[89.1px]">
        <p className="block leading-[19.6px]">team-badging</p>
      </div>
    </div>
  );
}

function Input163() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame163() {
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

function Svg216() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame163 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label110() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7400.13px]" data-name="Label">
      <Input163 />
      <Svg216 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[65.97px]">
        <p className="block leading-[19.6px]">test - zheli</p>
      </div>
    </div>
  );
}

function Input164() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame164() {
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

function Svg217() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame164 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label111() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7435.73px]" data-name="Label">
      <Input164 />
      <Svg217 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[90.94px]">
        <p className="block leading-[19.6px]">TEST AI Group</p>
      </div>
    </div>
  );
}

function Input165() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame165() {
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

function Svg218() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame165 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label112() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7471.32px]" data-name="Label">
      <Input165 />
      <Svg218 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[69.5px]">
        <p className="block leading-[19.6px]">test events</p>
      </div>
    </div>
  );
}

function Input166() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame166() {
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

function Svg219() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame166 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label113() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7506.91px]" data-name="Label">
      <Input166 />
      <Svg219 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[66.29px]">
        <p className="block leading-[19.6px]">Test group</p>
      </div>
    </div>
  );
}

function Input167() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame167() {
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

function Svg220() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame167 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label114() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7542.51px]" data-name="Label">
      <Input167 />
      <Svg220 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[109.58px]">
        <p className="block leading-[19.6px]">Test group Emma</p>
      </div>
    </div>
  );
}

function Input168() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame168() {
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

function Svg221() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame168 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label115() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7578.1px]" data-name="Label">
      <Input168 />
      <Svg221 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[153.58px]">
        <p className="block leading-[19.6px]">Test group skills insights</p>
      </div>
    </div>
  );
}

function Input169() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame169() {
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

function Svg222() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame169 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label116() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7613.7px]" data-name="Label">
      <Input169 />
      <Svg222 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[146.83px]">
        <p className="block leading-[19.6px]">Test Group UFBLI-1349</p>
      </div>
    </div>
  );
}

function Input170() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame170() {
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

function Svg223() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame170 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label117() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7649.29px]" data-name="Label">
      <Input170 />
      <Svg223 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[74.04px]">
        <p className="block leading-[19.6px]">TEST LQA 2</p>
      </div>
    </div>
  );
}

function Input171() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame171() {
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

function Svg224() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame171 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label118() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7684.88px]" data-name="Label">
      <Input171 />
      <Svg224 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[76.22px]">
        <p className="block leading-[19.6px]">test_QA_TR</p>
      </div>
    </div>
  );
}

function Input172() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame172() {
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

function Svg225() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame172 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label119() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7720.48px]" data-name="Label">
      <Input172 />
      <Svg225 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[120.93px]">
        <p className="block leading-[19.6px]">test-cansu-group-1</p>
      </div>
    </div>
  );
}

function Input173() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame173() {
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

function Svg226() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame173 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label120() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7756.07px]" data-name="Label">
      <Input173 />
      <Svg226 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[30.01px]">
        <p className="block leading-[19.6px]">test1</p>
      </div>
    </div>
  );
}

function Input174() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame174() {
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

function Svg227() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame174 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label121() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7791.66px]" data-name="Label">
      <Input174 />
      <Svg227 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[49.68px]">
        <p className="block leading-[19.6px]">Test100</p>
      </div>
    </div>
  );
}

function Input175() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame175() {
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

function Svg228() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame175 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label122() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7827.26px]" data-name="Label">
      <Input175 />
      <Svg228 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[38.18px]">
        <p className="block leading-[19.6px]">test12</p>
      </div>
    </div>
  );
}

function Input176() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame176() {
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

function Svg229() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame176 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label123() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7862.85px]" data-name="Label">
      <Input176 />
      <Svg229 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[46.36px]">
        <p className="block leading-[19.6px]">test123</p>
      </div>
    </div>
  );
}

function Input177() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame177() {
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

function Svg230() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame177 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label124() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7898.45px]" data-name="Label">
      <Input177 />
      <Svg230 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[46.31px]">
        <p className="block leading-[19.6px]">test145</p>
      </div>
    </div>
  );
}

function Input178() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame178() {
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

function Svg231() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame178 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label125() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7934.04px]" data-name="Label">
      <Input178 />
      <Svg231 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[58.13px]">
        <p className="block leading-[19.6px]">test1utku</p>
      </div>
    </div>
  );
}

function Input179() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame179() {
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

function Svg232() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame179 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label126() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[7969.63px]" data-name="Label">
      <Input179 />
      <Svg232 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[92.7px]">
        <p className="block leading-[19.6px]">TestForActivity</p>
      </div>
    </div>
  );
}

function Input180() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame180() {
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

function Svg233() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame180 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label127() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8005.23px]" data-name="Label">
      <Input180 />
      <Svg233 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[65.01px]">
        <p className="block leading-[19.6px]">TestGroup</p>
      </div>
    </div>
  );
}

function Input181() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame181() {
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

function Svg234() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame181 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label128() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8040.82px]" data-name="Label">
      <Input181 />
      <Svg234 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[69.11px]">
        <p className="block leading-[19.6px]">testing 123</p>
      </div>
    </div>
  );
}

function Input182() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame182() {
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

function Svg235() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame182 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label129() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8076.41px]" data-name="Label">
      <Input182 />
      <Svg235 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[125.66px]">
        <p className="block leading-[19.6px]">Testing LQA H 2022</p>
      </div>
    </div>
  );
}

function Input183() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame183() {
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

function Svg236() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame183 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label130() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8112.01px]" data-name="Label">
      <Input183 />
      <Svg236 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[74.9px]">
        <p className="block leading-[19.6px]">testingmary</p>
      </div>
    </div>
  );
}

function Input184() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame184() {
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

function Svg237() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame184 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label131() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8147.6px]" data-name="Label">
      <Input184 />
      <Svg237 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[76.56px]">
        <p className="block leading-[19.6px]">TestTestTest</p>
      </div>
    </div>
  );
}

function Input185() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame185() {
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

function Svg238() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame185 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label132() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8183.2px]" data-name="Label">
      <Input185 />
      <Svg238 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[90.45px]">
        <p className="block leading-[19.6px]">This is a group</p>
      </div>
    </div>
  );
}

function Input186() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame186() {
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

function Svg239() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame186 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label133() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8218.79px]" data-name="Label">
      <Input186 />
      <Svg239 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[24.13px]">
        <p className="block leading-[19.6px]">Titu</p>
      </div>
    </div>
  );
}

function Input187() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame187() {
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

function Svg240() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame187 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label134() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8254.38px]" data-name="Label">
      <Input187 />
      <Svg240 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[100.85px]">
        <p className="block leading-[19.6px]">ub-insights-eng</p>
      </div>
    </div>
  );
}

function Input188() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame188() {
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

function Svg241() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame188 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label135() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8289.98px]" data-name="Label">
      <Input188 />
      <Svg241 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[62.86px]">
        <p className="block leading-[19.6px]">UBCohort</p>
      </div>
    </div>
  );
}

function Input189() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame189() {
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

function Svg242() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame189 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label136() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8325.57px]" data-name="Label">
      <Input189 />
      <Svg242 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[80.9px]">
        <p className="block leading-[19.6px]">UFB Product</p>
      </div>
    </div>
  );
}

function Input190() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame190() {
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

function Svg243() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame190 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label137() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8361.16px]" data-name="Label">
      <Input190 />
      <Svg243 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[81.86px]">
        <p className="block leading-[19.6px]">UFB Support</p>
      </div>
    </div>
  );
}

function Input191() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame191() {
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

function Svg244() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame191 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label138() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8396.76px]" data-name="Label">
      <Input191 />
      <Svg244 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[71.2px]">
        <p className="block leading-[19.6px]">usertesting</p>
      </div>
    </div>
  );
}

function Input192() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame192() {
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

function Svg245() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame192 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label139() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8432.35px]" data-name="Label">
      <Input192 />
      <Svg245 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[44.19px]">
        <p className="block leading-[19.6px]">webtrb</p>
      </div>
    </div>
  );
}

function Input193() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame193() {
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

function Svg246() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame193 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label140() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8467.95px]" data-name="Label">
      <Input193 />
      <Svg246 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[108.08px]">
        <p className="block leading-[19.6px]">wynne test group</p>
      </div>
    </div>
  );
}

function Input194() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame194() {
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

function Svg247() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame194 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label141() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8503.54px]" data-name="Label">
      <Input194 />
      <Svg247 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[96.44px]">
        <p className="block leading-[19.6px]">zheli test group</p>
      </div>
    </div>
  );
}

function Input195() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame195() {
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

function Svg248() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame195 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label142() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8539.13px]" data-name="Label">
      <Input195 />
      <Svg248 />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[13.06px]">
        <p className="block leading-[19.6px]">zz</p>
      </div>
    </div>
  );
}

function Input196() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame196() {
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

function Svg249() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame196 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label143() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8574.73px]" data-name="Label">
      <Input196 />
      <Svg249 />
      <div className="absolute flex flex-col font-['Hiragino_Sans:W0',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[41.626px]">
        <p className="block leading-[19.6px]">テスト</p>
      </div>
    </div>
  );
}

function Input197() {
  return (
    <div className="absolute bg-[#ffffff] left-0 rounded-[2.5px] size-px top-2" data-name="Input">
      <div
        aria-hidden="true"
        className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]"
      />
    </div>
  );
}

function Frame197() {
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

function Svg250() {
  return (
    <div className="absolute left-0 rounded-sm size-4 top-2.5" data-name="SVG">
      <div className="overflow-clip relative size-4">
        <Frame197 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#33364a] border-solid inset-0 pointer-events-none rounded-sm"
      />
    </div>
  );
}

function Label144() {
  return (
    <div className="absolute h-[35.59px] left-4 right-[31px] top-[8610.32px]" data-name="Label">
      <Input197 />
      <Svg250 />
      <div className="absolute flex flex-col font-['Hiragino_Sans:W0',_sans-serif] h-[18px] justify-center leading-[0] left-6 not-italic text-[#2a2b3f] text-[14px] text-left top-[17.5px] translate-y-[-50%] w-[124.302px]">
        <p className="block leading-[19.6px]">テストテストテスト</p>
      </div>
    </div>
  );
}

function LabelGroup() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="label-group"
    >
      <div className="flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2a2b3f] text-[16px] text-left w-[117.279px]">
        <p className="block leading-[1.2]">License type</p>
      </div>
    </div>
  );
}

function RadioIcon() {
  return (
    <div className="relative shrink-0 size-5" data-name="radio-icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="radio-icon">
          <path d={svgPaths.p37951000} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Option1() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-start justify-start max-w-[800px] px-0 py-2 relative shrink-0 w-full"
      data-name="option-1"
    >
      <RadioIcon />
      <div className="basis-0 font-['Udemy_Sans_Web:Regular',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#2a2b3f] text-[16px] text-left">
        <p className="block leading-[1.4]">All licenses</p>
      </div>
    </div>
  );
}

function RadioIcon1() {
  return (
    <div className="relative shrink-0 size-5" data-name="radio-icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="radio-icon">
          <path d={svgPaths.p37951000} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Option2() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-start justify-start max-w-[800px] px-0 py-2 relative shrink-0 w-full"
      data-name="option-2"
    >
      <RadioIcon1 />
      <div className="basis-0 font-['Udemy_Sans_Web:Regular',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#2a2b3f] text-[16px] text-left">
        <p className="block leading-[1.4]">Enterprise Pro</p>
      </div>
    </div>
  );
}

function RadioIcon2() {
  return (
    <div className="relative shrink-0 size-5" data-name="radio-icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="radio-icon">
          <path d={svgPaths.p37951000} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Option3() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-start justify-start max-w-[800px] px-0 py-2 relative shrink-0 w-full"
      data-name="option-3"
    >
      <RadioIcon2 />
      <div className="basis-0 font-['Udemy_Sans_Web:Regular',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#2a2b3f] text-[16px] text-left">
        <p className="block leading-[1.4]">Enterprise only</p>
      </div>
    </div>
  );
}

function RadioIcon3() {
  return (
    <div className="relative shrink-0 size-5" data-name="radio-icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="radio-icon">
          <path d={svgPaths.p37951000} fill="var(--fill-0, #2A2B3F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Option4() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-start justify-start max-w-[800px] px-0 py-2 relative shrink-0 w-full"
      data-name="option-4"
    >
      <RadioIcon3 />
      <div className="basis-0 font-['Udemy_Sans_Web:Regular',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#2a2b3f] text-[16px] text-left">
        <p className="block leading-[1.4]">AI Growth</p>
      </div>
    </div>
  );
}

function AllCheckbox() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-0.5 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="all-checkbox"
    >
      <Option1 />
      <Option2 />
      <Option3 />
      <Option4 />
    </div>
  );
}

function Radio() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-col gap-[9px] items-start justify-start left-3.5 max-w-[800px] p-0 top-[150px] w-[183px]"
      data-name="radio"
    >
      <LabelGroup />
      <AllCheckbox />
    </div>
  );
}

export default function Frame198() {
  return (
    <div className="bg-[#ffffff] relative size-full" data-name="Frame">
      <Heading2 />
      <HorizontalBorder />
      <Label />
      <Label1 />
      <Group2 />
      <HorizontalBorder12 />
      <HorizontalBorder13 />
      <HorizontalBorder14 />
      <HorizontalBorder15 />
      <HorizontalBorder16 />
      <HorizontalBorder17 />
      <HorizontalBorder18 />
      <HorizontalBorder19 />
      <HorizontalBorder20 />
      <HorizontalBorder21 />
      <HorizontalBorder22 />
      <HorizontalBorder23 />
      <HorizontalBorder24 />
      <HorizontalBorder25 />
      <HorizontalBorder26 />
      <HorizontalBorder27 />
      <HorizontalBorder28 />
      <HorizontalBorder29 />
      <HorizontalBorder30 />
      <HorizontalBorder31 />
      <HorizontalBorder32 />
      <HorizontalBorder33 />
      <HorizontalBorder34 />
      <HorizontalBorder35 />
      <HorizontalBorder36 />
      <HorizontalBorder37 />
      <HorizontalBorder38 />
      <HorizontalBorder39 />
      <HorizontalBorder40 />
      <HorizontalBorder41 />
      <HorizontalBorder42 />
      <HorizontalBorder43 />
      <HorizontalBorder44 />
      <HorizontalBorder45 />
      <HorizontalBorder46 />
      <HorizontalBorder47 />
      <HorizontalBorder48 />
      <HorizontalBorder49 />
      <HorizontalBorder50 />
      <HorizontalBorder51 />
      <HorizontalBorder52 />
      <Border />
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[19.2px] justify-center leading-[0] left-4 not-italic text-[#2a2b3f] text-[16px] text-left top-[3226px] translate-y-[-50%] w-[55.63px]">
        <p className="block leading-[19.2px]">Groups</p>
      </div>
      <div className="absolute flex flex-col font-['Udemy_Sans_Web:Regular',_sans-serif] h-[18px] justify-center leading-[0] left-4 not-italic text-[#2a2b3f] text-[14px] text-left top-[3254.8px] translate-y-[-50%] w-[192.61px]">
        <p className="block leading-[19.6px]">13489 users are not in a group.</p>
      </div>
      <Link1 />
      <Label2 />
      <Label3 />
      <Label4 />
      <Label5 />
      <Label6 />
      <Label7 />
      <Label8 />
      <Label9 />
      <Label10 />
      <Label11 />
      <Label12 />
      <Label13 />
      <Label14 />
      <Label15 />
      <Label16 />
      <Label17 />
      <Label18 />
      <Label19 />
      <Label20 />
      <Label21 />
      <Label22 />
      <Label23 />
      <Label24 />
      <Label25 />
      <Label26 />
      <Label27 />
      <Label28 />
      <Label29 />
      <Label30 />
      <Label31 />
      <Label32 />
      <Label33 />
      <Label34 />
      <Label35 />
      <Label36 />
      <Label37 />
      <Label38 />
      <Label39 />
      <Label40 />
      <Label41 />
      <Label42 />
      <Label43 />
      <Label44 />
      <Label45 />
      <Label46 />
      <Label47 />
      <Label48 />
      <Label49 />
      <Label50 />
      <Label51 />
      <Label52 />
      <Label53 />
      <Label54 />
      <Label55 />
      <Label56 />
      <Label57 />
      <Label58 />
      <Label59 />
      <Label60 />
      <Label61 />
      <Label62 />
      <Label63 />
      <Label64 />
      <Label65 />
      <Label66 />
      <Label67 />
      <Label68 />
      <Label69 />
      <Label70 />
      <Label71 />
      <Label72 />
      <Label73 />
      <Label74 />
      <Label75 />
      <Label76 />
      <Label77 />
      <Label78 />
      <Label79 />
      <Label80 />
      <Label81 />
      <Label82 />
      <Label83 />
      <Label84 />
      <Label85 />
      <Label86 />
      <Label87 />
      <Label88 />
      <Label89 />
      <Label90 />
      <Label91 />
      <Label92 />
      <Label93 />
      <Label94 />
      <Label95 />
      <Label96 />
      <Label97 />
      <Label98 />
      <Label99 />
      <Label100 />
      <Label101 />
      <Label102 />
      <Label103 />
      <Label104 />
      <Label105 />
      <Label106 />
      <Label107 />
      <Label108 />
      <Label109 />
      <Label110 />
      <Label111 />
      <Label112 />
      <Label113 />
      <Label114 />
      <Label115 />
      <Label116 />
      <Label117 />
      <Label118 />
      <Label119 />
      <Label120 />
      <Label121 />
      <Label122 />
      <Label123 />
      <Label124 />
      <Label125 />
      <Label126 />
      <Label127 />
      <Label128 />
      <Label129 />
      <Label130 />
      <Label131 />
      <Label132 />
      <Label133 />
      <Label134 />
      <Label135 />
      <Label136 />
      <Label137 />
      <Label138 />
      <Label139 />
      <Label140 />
      <Label141 />
      <Label142 />
      <Label143 />
      <Label144 />
      <Radio />
    </div>
  );
}