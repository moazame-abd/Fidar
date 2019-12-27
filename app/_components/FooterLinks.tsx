import SocialLinks from "./SocialLinks"

const FooterLinks = () => {
  return (
    <div className="grid md:grid-cols-2 grid-cols-1 xl:grid-cols-3 w-full gap-5 md:gap-0  xl:gap-40 xl:items-start place-items-center  justify-between  ">
        <div className="relative flex flex-col  xl:col-span-1  md:col-span-2 items-end w-full xl:w-61.75   order-3 md:order-3 xl:order-1 md:items-end md:justify-self-end xl:mr-0  ">
           <div className="w-full pr-18 ">
                <h1 className=" text-[#003264]  text-[20px] xl:text-[24px] pr-10   text-end ">نشان اعتماد
                    {/* <span className="absolute md:left-30 top-8 md:right-0 xl:left-0  xl:right-0 xl:top-10 h-px right-12 left-20    xl:w-61.75 bg-[#B0B0B0] "></span> */}
                </h1>
            </div> 
            <div className="w-full xl:px-0 px-25 md:px-10">
                <div className="border border-[#B0B0B0] w-full"></div>
            </div>

             
            <div className="hidden md:flex md:mr-5 xl:mr-0 items-end mt-8.5">
                <img src="/image 15.png" alt="image" className="w-[130px] h-[130px]" />
                <img src="/image 14.png" alt="image" className="w-[120.40441131591797px] h-32.75" />
               
                
            </div>
            <div className="hidden  md:flex md:mt-5 xl:mt-20 group ">
                <button className="w-12 h-12 cursor-pointer bg-[#0054A6] group-hover:bg-[#0A7EEE] text-[#FFFFFF] text-[18px] rounded-[36.68px] flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#fff" className="-rotate-[43.13deg] ">
                    <path d="M18.0701 10.3204C17.8801 10.3204 17.6901 10.2504 17.5401 10.1004L12.0001 4.56043L6.46012 10.1004C6.17012 10.3904 5.69012 10.3904 5.40012 10.1004C5.11012 9.81043 5.11012 9.33043 5.40012 9.04043L11.4701 2.97043C11.7601 2.68043 12.2401 2.68043 12.5301 2.97043L18.6001 9.04043C18.8901 9.33043 18.8901 9.81043 18.6001 10.1004C18.4601 10.2504 18.2601 10.3204 18.0701 10.3204Z" fill="white" />
                    <path d="M12 21.2499C11.59 21.2499 11.25 20.9099 11.25 20.4999V3.66992C11.25 3.25992 11.59 2.91992 12 2.91992C12.41 2.91992 12.75 3.25992 12.75 3.66992V20.4999C12.75 20.9099 12.41 21.2499 12 21.2499Z" fill="white" />
                    </svg>
                </button>
                <button className="w-45.25 md:mr-5  h-[47.673316955566406px] bg-[#0054A6] group-hover:bg-[#0A7EEE] cursor-pointer text-[#FFFFFF] text-[14px] md:text-[16px] xl:text-[18px] rounded-[36.68px]">
                    دریافت کاتالوگ
                    
                </button>

            </div>
           <div className="hidden  absolute xl:hidden left-28 top-0 md:flex gap-4">
            <SocialLinks />
            <SocialLinks />
            </div>
            <div className="md:hidden w-full px-5 flex items-center justify-between">
                <SocialLinks className="static" />

                <div className="flex flex-col  ">
                    <div className="flex pt-10">
                        <img src="/image 15.png" alt="image" className="w-32.5 h-32.5" />
                        <img src="/image 14.png" alt="image" className="w-[120.40441131591797px] h-32.75" />

                    </div>
                    <div className="md:hidden pt-20  mb-0 mr-3 mt-10 flex md:mt-5 xl:mt-20 group ">
                        <button className="w-12 h-12 cursor-pointer bg-[#0054A6] group-hover:bg-[#0A7EEE] text-[#FFFFFF] text-[18px] rounded-[36.68px] flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#fff" className="-rotate-[43.13deg] ">
                            <path d="M18.0701 10.3204C17.8801 10.3204 17.6901 10.2504 17.5401 10.1004L12.0001 4.56043L6.46012 10.1004C6.17012 10.3904 5.69012 10.3904 5.40012 10.1004C5.11012 9.81043 5.11012 9.33043 5.40012 9.04043L11.4701 2.97043C11.7601 2.68043 12.2401 2.68043 12.5301 2.97043L18.6001 9.04043C18.8901 9.33043 18.8901 9.81043 18.6001 10.1004C18.4601 10.2504 18.2601 10.3204 18.0701 10.3204Z" fill="white" />
                            <path d="M12 21.2499C11.59 21.2499 11.25 20.9099 11.25 20.4999V3.66992C11.25 3.25992 11.59 2.91992 12 2.91992C12.41 2.91992 12.75 3.25992 12.75 3.66992V20.4999C12.75 20.9099 12.41 21.2499 12 21.2499Z" fill="white" />
                            </svg>
                        </button>
                        <button className="w-45.25 h-[47.673316955566406px]  bg-[#0054A6] group-hover:bg-[#0A7EEE] cursor-pointer text-[#FFFFFF] text-[14px] md:text-[16px] xl:text-[18px] rounded-[36.68px] ">
                            دریافت کاتالوگ
                            
                        </button>

                    </div>
                </div>

                <SocialLinks className="static" />
            </div>



            

        </div>
        <div className="flex flex-col items-end w-61.75 order-2 md:order-1 xl:order-2 ">
            <h1 className="relative text-[#003264] text-[20px] xl:text-[24px] pr-4 ">فیدار
                {/* <span className="absolute right-0 top-10 h-px w-61.75 bg-[#B0B0B0] "></span> */}
            </h1>
            <div className="border border-[#B0B0B0] w-full max-w-[647.4526977539062px] mx-auto  mr-4 "></div>

           
            <div className="text-[#7E7E7E] text-[14px] xl:text-[16px] mt-6 flex flex-col text-justify  items-end pr-4 gap-5 font-medium">
                <span className="hover:text-[#0A7EEE] cursor-pointer" >درباره فیدار</span>
                <span className="hover:text-[#0A7EEE] cursor-pointer" >مشتریان فیدار</span>
                <span className="hover:text-[#0A7EEE] cursor-pointer">نمایندگی های فیدار</span>
                <span className="hover:text-[#0A7EEE] cursor-pointer">تماس با ما</span>
                <span className="hover:text-[#0A7EEE] cursor-pointer">همکاری با ما</span>
                <span className="hover:text-[#0A7EEE] cursor-pointer">دریافت نمایندگی</span>
            </div>

            

        </div>
        <div className="flex flex-col items-end w-61.75 order-1 md:order-2 xl:order-3 ">
            <h1 className="relative text-[#003264] text-[20px] xl:text-[24px] pr-4  ">دسترسی سریع
                {/* <span className="absolute right-0 top-10 h-px w-61.75 bg-[#B0B0B0] "></span> */}
            </h1>
            <div className="border border-[#B0B0B0] w-full max-w-[647.4526977539062px] mx-auto  mr-4 "></div>

            <div className="text-[#7E7E7E] text-[14px] xl:text-[16px] mt-6 flex flex-col text-justify  items-end pr-4  gap-5 font-medium " >
                <span className="hover:text-[#0A7EEE] cursor-pointer" >پشتیبانی</span>
                <span className="hover:text-[#0A7EEE] cursor-pointer" >آموزش</span>
                <span className="hover:text-[#0A7EEE] cursor-pointer">مشاوره</span>
                <span className="hover:text-[#0A7EEE] cursor-pointer" >اخبار فیدار</span>
                <span className="hover:text-[#0A7EEE] cursor-pointer" >اخبار فناوری</span>
                <span className="hover:text-[#0A7EEE] cursor-pointer" >مقالات</span>
            </div>

            

        </div>

    </div>
  )
}

export default FooterLinks