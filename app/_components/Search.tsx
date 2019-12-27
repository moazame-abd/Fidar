import { useState } from "react";

const Search = () => {
  const[open,setOpen]=useState<"all"|"new"|null>(null)
  return (
    <div className="flex flex-col xl:flex-row gap-5 xl:gap-0 mx-auto px-10 xl:px-0  w-full justify-between ">
      <div className="w-98.75 h-12  relative flex items-center mx-auto bg-[#F9F9F9] rounded-[10px] xl:ml-18">
        
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className="absolute left-3 text-[#7E7E7E]"
        >
          <path
            d="M11 20C15.9706 20 20 15.9706 20 11C20 6.02944 15.9706 2 11 2C6.02944 2 2 6.02944 2 11C2 15.9706 6.02944 20 11 20Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.8978 20.4629C19.1822 22.1242 20.3546 22.4637 21.4838 21.2188C22.5159 20.0805 22.1195 18.9585 20.5969 18.7278C19.4713 18.5472 18.7052 19.3313 18.8978 20.4629Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <input
          type="text"
          placeholder="جستجو در اخبار"
          className="
            w-full h-full
            text-[#7E7E7E]
            bg-transparent
            pl-12 pr-4
            text-right
            placeholder:text-[#7E7E7E]
            placeholder:text-[16px]
            focus:outline-none
          "
        />
      </div>
      <div className="w-78.25 flex items-center justify-between h-auto gap-2 mx-auto  xl:mr-18 ">
        <div className="relative w-full bg-[#0054A6] rounded-[28.33px] flex items-center justify-center p-1" onClick={()=>setOpen((open==="new"?null:"new"))}>
            <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" fill="none" className="rotate-90 w-[18.790876388549805px] h-[18.790876388549805px]">
            <path d="M8.90991 19.9201L15.4299 13.4001C16.1999 12.6301 16.1999 11.3701 15.4299 10.6001L8.90991 4.08008" stroke="#FEFEFE" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          <span className="text-[#FEFEFE] xl:text-[16px] cursor-pointer">جدید ترین ها</span>
          {open==="new" && (
            <div className="absolute -bottom-18 w-30.25 h-auto p-3 bg-[#0054A6] flex flex-col items-center justify-center gap-2">
              <span className="text-[#E4EEFF] text-[14px] hover:text-[#29ABE2] cursor-pointer">پربازدید ترین ها</span>
              <span className="text-[#E4EEFF] text-[14px] hover:text-[#29ABE2] cursor-pointer">جدیدترین ها</span>

            </div>
          )}
        </div>
        <div className="relative w-full bg-[#E4EEFF] rounded-[28.33px] flex justify-center items-center p-1" onClick={()=>setOpen((open==="all"?null:"all"))}>
            <svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" fill="none" className="rotate-90 w-[18.790876388549805px] h-[18.790876388549805px]">
            <path d="M8.90991 19.9201L15.4299 13.4001C16.1999 12.6301 16.1999 11.3701 15.4299 10.6001L8.90991 4.08008" stroke="#0054A6" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-[#0054A6] xl:text-[16px] cursor-pointer">همه</span>
            {open==="all" && (
              <div className="absolute -bottom-24 w-30.25 h-auto p-3 bg-[#E4EEFF] flex flex-col items-center justify-center gap-2">
                <span className="text-[#0054A6] hover:text-[#29ABE2] cursor-pointer text-[14px] ">همه</span>
                <span className="text-[#0054A6] text-[14px] hover:text-[#29ABE2] cursor-pointer">فناوری</span>
                <span className="text-[#0054A6] text-[14px] hover:text-[#29ABE2] cursor-pointer">فیدار</span>


              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Search;
