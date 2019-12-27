
const FooterNewsletter = () => {
  return (
    <div className="absolute xl:-top-40  -top-80 z-40 xl:w-249.25 w-full left-1/2 -translate-x-1/2  h-71.75 bg-linear-to-b from-[#EBF4F5] to-[#B5C6E0] rounded-[45px] flex flex-col items-center ">
        <div className="flex flex-col text-[#0054A6] justify-center items-center mt-7.5">

            <h1 className="xl:text-[24px] md:text-[20px] text-[18px]">عضویت در خبرنامه</h1>
            <span className="xl:text-[16px] md:text-[14px] text-[12px]">با فیدار به روز باشید</span>
        </div>
        <input type="email"className="md:w-[calc(100%-20rem)] w-[calc(100%-10rem)] md pr-4 h-[56px] bg-[#FEFEFE] placeholder:text-right placeholder:text-[#ADADAD] placeholder:mr-4 focus:outline-none text-black text-right  rounded-[10px] mt-5" placeholder="ایمیل خود را وارد کنید" />
        <button className="md:w-48.75 w-[177.27272033691406px] h-10 xl:h-12 md:h-11 rounded-[50px] bg-[#0A7EEE] text-[20px] text-[#FEFEFE] mt-6.25 cursor-pointer hover:bg-[#FEFEFE] hover:text-[#0A7EEE] hover:border hover:border-[#0A7EEE] transition-colors duration-300">عضویت</button>

    </div>
  )
}

export default FooterNewsletter