export default function Button() {
  return (
    <div className="bg-[#f2efff] relative rounded size-full" data-name="Button">
      <div
        aria-hidden="true"
        className="absolute border border-[#6d28d2] border-solid inset-0 pointer-events-none rounded"
      />
      <div
        className="absolute flex flex-col font-['Udemy_Sans_Web:Bold',_sans-serif] h-[18px] justify-center leading-[0] not-italic text-[#6d28d2] text-[14px] text-center top-5 translate-x-[-50%] translate-y-[-50%] w-[74px]"
        style={{ left: "calc(50% - 3.5px)" }}
      >
        <p className="block leading-[16.8px]">4 Groups</p>
      </div>
    </div>
  );
}