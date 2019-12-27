import SocialLinks from "@/app/_components/SocialLinks"
import FooterNewsletter from "./FooterNewsletter"
import FooterLinks from "./FooterLinks"
const footer = () => {
  return (
   <div className="px-5 md:px-8 mt-120  ">

    <div className="relative bg-[#F2F2F2] h-auto pb-20 py-10 w-full xl:px-10 max-w-344   xl:h-175  md:h-198.25 flex justify-center md:mt-120 xl:mt-95 mx-auto rounded-[45px] mb-5 ">
      <div className="flex items-center  w-[1018.50390625px] ">
        <FooterLinks/>

      </div>
      <div className=" hidden absolute xl:flex  w-full  ">

        <SocialLinks className="absolute md:top-94 xl:top-0 xl:left-0 md:left-40 xl:ml-8  "/>
        <SocialLinks className="absolute md:top-94 xl:top-0 md:left-20 xl:left-auto  xl:right-0 xl:mr-8"/>

      </div>
      <FooterNewsletter/>
       <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1149 148"
        className="h-65 w-full max-w-287.25 hidden xl:block absolute -top-15 left-1/2 -translate-x-1/2 pointer-events-none"
        aria-hidden="true"
        >
        <path
            d="m1149,0h0c-19.98.06-30.88.55-39.43,4.9-8.47,4.32-15.35,11.2-19.67,19.67-4.9,9.63-4.9,22.23-4.9,47.43v4c0,25.2,0,37.8-4.9,47.43-4.32,8.47-11.2,15.35-19.67,19.66-9.63,4.91-22.23,4.91-47.43,4.91H118c-25.2,0-37.8,0-47.43-4.91-8.47-4.31-15.35-11.19-19.67-19.66-4.9-9.63-4.9-22.23-4.9-47.43v-4c0-25.2,0-37.8-4.9-47.43-4.32-8.47-11.2-15.35-19.67-19.67C15.88,2.08,9.36.88,0,.38v-.38h1149Z"
            fill="#FEFEFE"
            />
        </svg>
        <div className="absolute bottom-0 w-full h-19.5 bg-[#F9F9F9] rounded-b-[45px] flex items-center justify-center">
          <span className="text-[#003264] md:text-[16px] text-[14px] xl:text-[12px] font-medium">.تمامی حقوق این وبسایت برای فیدار محفوظ است</span>

        </div>
    </div>
  </div>
  )
}

export default footer