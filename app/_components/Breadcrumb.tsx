import Image from "next/image";

const Breadcrumb = () => {
  return (
    <div className="px-5 md:px-8 ">

      <div className="bg-[#F9F9F9]   md:h-14 w-full max-w-344 h-12   flex mx-auto mt-10.75 justify-end rounded-[50px] items-center gap-4 ">
          <div className="flex gap-2 text-[14px]">

              <span className="text-[#0054A6]">اخبار</span>
              <span className="text-[#7E7E7E]">/ فیدار</span>
          </div>
          <Image src="/Group 8316.png" alt="image" width={28} height={28} className="w-[28px] h-[28px] mr-[20px]" />
      </div>
    </div>
  )
}

export default Breadcrumb