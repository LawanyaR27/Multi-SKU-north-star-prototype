import clsx from "clsx";
type TextTextProps = {
  text: string;
  additionalClassNames?: string;
};

function TextText({ text, additionalClassNames = "" }: TextTextProps) {
  return (
    <div className={clsx("h-[20.998px] relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#0a0a0a] text-[14px] top-[0.22px] tracking-[-0.1504px]">{text}</p>
      </div>
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-white border-[#d1d2e0] border-[0.556px] border-solid relative rounded-[16px] size-full" data-name="Container">
      <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[15.45px] top-[19.89px] w-[231.436px]">
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
          <p className="font-['Udemy_Sans_Web:light',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#717182] text-[14px] w-full whitespace-pre-wrap">License Summary</p>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
            <div className="h-[49.991px] relative shrink-0 w-full" data-name="Container">
              <div className="absolute h-[20.998px] left-0 top-0 w-[123.481px]" data-name="Text">
                <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-[-0.55px] not-italic text-[#0a0a0a] text-[14px] top-[-0.55px] tracking-[-0.1504px]">Used:</p>
                <div className="absolute content-stretch flex h-[16.111px] items-center left-[41.44px] top-[2.22px] w-[32.5px]" data-name="Text">
                  <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] tracking-[-0.1504px]">3140</p>
                </div>
                <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-[77.45px] not-italic text-[#0a0a0a] text-[14px] top-[-0.55px] tracking-[-0.1504px] w-[50px] whitespace-pre-wrap">/ 4,000</p>
              </div>
              <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#0a0a0a] text-[14px] top-[29.22px] tracking-[-0.1504px]">Available:</p>
              <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[17px] justify-center leading-[0] left-[64.45px] not-italic text-[#0a0a0a] text-[14px] top-[39.95px] tracking-[-0.1504px] w-[26px]">
                <p className="leading-[21px] whitespace-pre-wrap">860</p>
              </div>
            </div>
            <div className="h-[33.984px] relative shrink-0 w-full" data-name="Container">
              <div className="absolute bg-[#ececf0] content-stretch flex flex-col h-[7.995px] items-start left-0 overflow-clip pr-[50.799px] rounded-[18641400px] top-0 w-[230.885px]" data-name="Container">
                <div className="bg-[#22c55e] h-[7.995px] shrink-0 w-full" data-name="Container" />
              </div>
              <div className="absolute h-[17.995px] left-[161.27px] top-[15.99px] w-[69.618px]" data-name="Text">
                <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#717182] text-[12px] top-[0.67px]">78% utilized</p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
          <p className="font-['Udemy_Sans_Web:light',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#717182] text-[14px]">License Types</p>
          <div className="h-[101.988px] relative shrink-0 w-full" data-name="Container">
            <div className="absolute content-stretch flex h-[20.998px] items-center justify-between left-0 top-0 w-[230.885px]" data-name="Container">
              <TextText text="Enterprise" additionalClassNames="w-[66.12px]" />
              <TextText text="50" additionalClassNames="w-[17.179px]" />
            </div>
            <div className="absolute content-stretch flex h-[20.998px] items-center justify-between left-0 top-[27px] w-[230.885px]" data-name="Container">
              <TextText text="Pro" additionalClassNames="w-[21.849px]" />
              <TextText text="256" additionalClassNames="w-[25.573px]" />
            </div>
            <div className="absolute content-stretch flex h-[20.998px] items-center justify-between left-0 top-[53.99px] w-[230.885px]" data-name="Container">
              <TextText text="AI Readiness" additionalClassNames="w-[82.726px]" />
              <TextText text="10" additionalClassNames="w-[15.017px]" />
            </div>
            <div className="absolute content-stretch flex h-[20.998px] items-center justify-between left-0 top-[80.99px] w-[230.885px]" data-name="Container">
              <TextText text="AI Growth" additionalClassNames="w-[63.507px]" />
              <TextText text="50" additionalClassNames="w-[17.179px]" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#6d28d2] left-[15.44px] min-w-[80px] rounded-[4px] top-[317.44px] w-[231px]" data-name="Button">
        <div className="flex flex-row items-center justify-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex gap-[4px] items-center justify-center min-w-[inherit] px-[12px] py-[8.5px] relative w-full">
            <p className="font-['Udemy_Sans_Web:bold',sans-serif] leading-[1.2] not-italic overflow-hidden relative shrink-0 text-[14px] text-ellipsis text-white">Manage licenses</p>
          </div>
        </div>
      </div>
    </div>
  );
}