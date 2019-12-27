
const NewsCard = () => {
  return (
    <div>
        <div className="flex flex-1 flex-col items-center   bg-[#F9F9F9] rounded-[25px]">
                        <div className="bg-[#FEFEFE] m-9 rounded-[25px] p-7">

                            <img src="/Union.png" alt="image" className="float-img" />

                            <p className="text-right text-[#003264] md:text-[20px] text-[16px] xl:text-[24px] line-clamp-5" dir="rtl">
                            این متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.
                            این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.
                            </p>

                            <p className="md:text-[16px] text-[14px] xl:text-[18px] text-[#7E7E7E] text-right  mt-12 line-clamp-8" dir="rtl" >این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است. این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح فیدار یک متن برای توضیح سامانه فیدار است.</p>
                            <div className="flex flex-col md:flex-row mt-7 justify-center items-center md:justify-between">
                                <div className="flex group order-2 items-center justify-center">

                                    <button className="md:w-12 w-10 h-10 md:h-12  cursor-pointer bg-[#0054A6] group-hover:bg-[#0A7EEE] text-[#FFFFFF] text-[18px] rounded-[36.68px] flex items-center justify-center">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="#fff"
                                            className="-rotate-[43.13deg]"
                                            >
                                            <path
                                            d="M18.0701 10.3204C17.8801 10.3204 17.6901 10.2504 17.5401 10.1004L12.0001 4.56043L6.46012 10.1004C6.17012 10.3904 5.69012 10.3904 5.40012 10.1004C5.11012 9.81043 5.11012 9.33043 5.40012 9.04043L11.4701 2.97043C11.7601 2.68043 12.2401 2.68043 12.5301 2.97043L18.6001 9.04043C18.8901 9.33043 18.8901 9.81043 18.6001 10.1004C18.4601 10.2504 18.2601 10.3204 18.0701 10.3204Z"
                                            fill="white"
                                            />
                                            <path
                                            d="M12 21.2499C11.59 21.2499 11.25 20.9099 11.25 20.4999V3.66992C11.25 3.25992 11.59 2.91992 12 2.91992C12.41 2.91992 12.75 3.25992 12.75 3.66992V20.4999C12.75 20.9099 12.41 21.2499 12 21.2499Z"
                                            fill="white"
                                            />
                                        </svg>
                                        </button>

                                        <button className="w-45.25 md:h-11 h-10 xl:h-[47.673316955566406px] bg-[#0054A6] group-hover:bg-[#0A7EEE] cursor-pointer text-[#FFFFFF] md:text-[16px] text-[14px]  xl:text-[18px] rounded-[36.68px]">
                                        خواندن کامل خبر
                                        </button>
                                </div>
                                <div className="flex items-center justify-center gap-2 order-1 md:order-2 mb-5 md:mb-0">
                                    <span className="text-[10px] md:text-[14px] text-[#ADADAD]" dir="rtl"> 40 بازدید</span>
                                    <div className="bg-[#0054A6] w-[33.44331359863281px] h-[6.160610675811768px] rounded-[22px]"></div>
                                    <span className="text-[10px] md:text-[14px] text-[#ADADAD]" dir="rtl">1400/12/12</span>
                                </div>

                            </div>
                        </div>
                    </div>
    </div>
  )
}

export default NewsCard