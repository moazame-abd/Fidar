import Image from "next/image";

const NewsCardAll = () => {
    return (
        <div className="group w-98  h-130.75 md:w-169.5 md:h-86.75 border border-[#0054A6] rounded-[40px] flex flex-col md:flex-row gap-2 items-center justify-center">
            <Image src="/picture.jpg" alt="image" width={296} height={283} className="w-[347px] h-[200px] md:w-74 md:h-70.75 rounded-t-[25px] md:rounded-t-0 md:rounded-l-[25px]" />
            <div className="flex flex-col items-end gap-2">
                <div className="flex items-center justify-end gap-2 font-medium ">
                    <span className="text-[10px] md:text-[14px] text-[#7E7E7E]" dir="rtl"> 40 بازدید</span>
                    <div className="bg-[#0054A6] w-2.75 h-[6.160610675811768px] rounded-[22px]"></div>
                    <span className="text-[10px] md:text-[14px] text-[#7E7E7E]" dir="rtl">1400/12/12</span>
                </div>
                <h1 className="xl:text-[20px] md:text-[18px] text-[16px]  line-clamp-1 text-[#7E7E7E] font-bold w-76.25" dir="rtl">این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.</h1>
                <p className="line-clamp-5 xl:text-[18px] md:text-[16px] text-[14px] text-[#7E7E7E] w-72.75 text-right" dir="rtl">این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.</p>
                <button className="md:w-12 w-10 h-10 md:h-12 text-[#0054A6] group-hover:text-white transition-all duration-300  cursor-pointer border border-[#0054A6] group-hover:bg-[#0054A6] text-[18px] rounded-[36.68px] flex items-center justify-center mt-5 self-start md:self-end">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="group-hover:-rotate-[43.13deg]  rotate-[43.13deg]"
                        >
                        <path
                        d="M18.0701 10.3204C17.8801 10.3204 17.6901 10.2504 17.5401 10.1004L12.0001 4.56043L6.46012 10.1004C6.17012 10.3904 5.69012 10.3904 5.40012 10.1004C5.11012 9.81043 5.11012 9.33043 5.40012 9.04043L11.4701 2.97043C11.7601 2.68043 12.2401 2.68043 12.5301 2.97043L18.6001 9.04043C18.8901 9.33043 18.8901 9.81043 18.6001 10.1004C18.4601 10.2504 18.2601 10.3204 18.0701 10.3204Z"
                        fill="currentColor"
                        />
                        <path
                        d="M12 21.2499C11.59 21.2499 11.25 20.9099 11.25 20.4999V3.66992C11.25 3.25992 11.59 2.91992 12 2.91992C12.41 2.91992 12.75 3.25992 12.75 3.66992V20.4999C12.75 20.9099 12.41 21.2499 12 21.2499Z"
                        fill="currentColor"
                        />
                    </svg>
                </button>
            </div>
    </div>
  )
}

export default NewsCardAll