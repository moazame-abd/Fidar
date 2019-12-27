"use client";

import { useState } from "react";
import MenuMobile from "./MenuMobile";
import Image from "next/image";


const Header = () => {
  const[open,setOpen] = useState<"services" | "products" |"news"|"collaboration"|"about"|"solution"|"lan"| null>(null);
  const [openMenu,setOpenMenu]=useState(false);
  
  return (
    <div className=" pt-10.5" >

      <div className="px-5 md:px-8  ">

         
        <div className=" relative bg-[#F3F5F7]   h-10 w-full max-w-344  xl:h-16  md:h-12 flex  mx-auto items-center  gap-4 justify-between xl:justify-center rounded-[40px]   ">
            <div className="hidden xl:block">

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 102.86 27"
                    className="absolute right-12 top-0 w-24 h-auto"
                >
                    <path
                    d="m0,0h102.86c-8.94,0-17.03,3.67-22.83,9.58-8,8.14-17.19,17.42-28.6,17.42s-20.6-9.28-28.6-17.42C17.03,3.67,8.94,0,0,0Z"
                    fill="#FEFEFE"
                    />
                </svg>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 102.86 26"
                    className="absolute right-12 bottom-0 w-24 h-auto"
                    >
                    <path
                    fill="#FEFEFE"
                    d="m80.87,17.25c5.74,5.42,13.48,8.75,21.99,8.75H0c8.52,0,16.25-3.33,21.99-8.75C30.41,9.28,39.83,0,51.43,0s21.02,9.28,29.44,17.25Z"
                    />
                </svg> <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 102.86 27"
                    className="absolute left-70 top-0 w-24 h-auto"
                    >
                    <path
                    d="m0,0h102.86c-8.94,0-17.03,3.67-22.83,9.58-8,8.14-17.19,17.42-28.6,17.42s-20.6-9.28-28.6-17.42C17.03,3.67,8.94,0,0,0Z"
                    fill="#FEFEFE"
                    />
                </svg>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 102.86 26"
                    className="absolute left-70 bottom-0 w-24 h-auto"
                    
                    >
                    <path
                    fill="#FEFEFE"
                    d="m80.87,17.25c5.74,5.42,13.48,8.75,21.99,8.75H0c8.52,0,16.25-3.33,21.99-8.75C30.41,9.28,39.83,0,51.43,0s21.02,9.28,29.44,17.25Z"

                    />
                    
                </svg>
            </div>

            <div className="w-[59.166664123535156px] h-7.5 xl:w-26.5 xl:h-11.5 md:w-17.75 md:h-9 border-2 border-[#7E7E7E] rounded-[50px] flex justify-center items-center ml-3">
                <button className="text-[#7E7E7E] text-[16px] font-medium">دمو</button>
            </div>
            <div className="relative" >
              <div onClick={()=>setOpen((open==="lan"?null:"lan"))}>

                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#fff" className="hidden xl:block"   >
                <g clipPath="url(#clip0_3186_7103)">
                <path d="M10.9702 20.77C5.59021 20.77 1.22021 16.4 1.22021 11.02C1.22021 5.64002 5.59021 1.27002 10.9702 1.27002C16.3502 1.27002 20.7202 5.64002 20.7202 11.02C20.7202 16.4 16.3502 20.77 10.9702 20.77ZM10.9702 2.77002C6.42021 2.77002 2.72021 6.47002 2.72021 11.02C2.72021 15.57 6.42021 19.27 10.9702 19.27C15.5202 19.27 19.2202 15.57 19.2202 11.02C19.2202 6.47002 15.5202 2.77002 10.9702 2.77002Z" fill="#7E7E7E" />
                <path d="M20.1204 22.74C19.9304 22.74 19.7604 22.71 19.6304 22.67C19.1804 22.54 18.3804 22.09 18.1304 20.61C18.0004 19.82 18.2004 19.09 18.7004 18.59C19.1904 18.09 19.9104 17.88 20.6904 18.01C21.6904 18.16 22.4204 18.67 22.6804 19.4C22.9404 20.13 22.7004 20.99 22.0104 21.74C21.2904 22.54 20.6104 22.74 20.1204 22.74ZM19.6004 20.36C19.6904 20.9 19.8904 21.19 20.0504 21.23C20.2004 21.27 20.5204 21.14 20.8904 20.73C21.2404 20.35 21.3104 20.05 21.2504 19.9C21.2004 19.75 20.9604 19.56 20.4404 19.49C20.1404 19.45 19.9004 19.49 19.7504 19.65C19.6004 19.8 19.5404 20.06 19.6004 20.36Z" fill="#7E7E7E" />
                </g>
                <defs>
                <clipPath id="clip0_3186_7103">
                <rect width="24" height="24" fill="white"/>
                </clipPath>
                </defs>
                </svg>
              </div>
                {open==="lan" && (
                        <div className="absolute z-50 top-12 p-4 -right-30 w-69.5 h-auto bg-[#F3F5F7] border-t-3 border-[#003264] gap-3 flex flex-col items-center justify-center">
                          <div className=" flex">
                            <input type="text" className=" relative left-2 bg-[#FEFEFE] w-62.75 h-12 rounded-[25px] placeholder:text-[#7E7E7E] placeholder:text-end placeholder:pr-2 placeholder:text-[14px] focus:outline-none text-[#7E7E7E] text-end pr-4 "  placeholder="فیدار"/>
                            <img src="/close-circle.png" alt="image"  className="absolute left-8 top-7 w-6 h-6" onClick={()=>setOpen((open==="lan"?null:null))}/>
                          </div>
                          <span className="text-[#003264] text-[14px]">نتایج جست و جو برای فیدار</span>
                          <div className="border border-[#7E7E7E] w-full"></div>
                          <div className="flex flex-col gap-4">
                            <div className="flex  justify-between gap-4">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="#003264" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M20.4999 12H3.66992" stroke="#003264" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                                <div className="flex flex-col text-[#7E7E7E] w-28 text-right self-end gap-3">
                                    <span className="text-[14px]">تیتر خبر</span>
                                    <span className="line-clamp-2 text-[12px]" dir="rtl">زیر تیتر خبر زیر تیتر خبر زیر تیتر خبر زیر تیتر خبر زیر تیتر خبر</span>
                                </div>
                                <img src="image3.png" alt="image" className="w-19.25 h-17.25 rounded-[5px]" />
                            </div>
                            <div className="flex  justify-between gap-4">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="#003264" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M20.4999 12H3.66992" stroke="#003264" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                                <div className="flex flex-col text-[#7E7E7E] w-28 text-right self-end gap-3">
                                    <span className="text-[14px]">تیتر خبر</span>
                                    <span className="line-clamp-2 text-[12px]" dir="rtl">زیر تیتر خبر زیر تیتر خبر زیر تیتر خبر زیر تیتر خبر زیر تیتر خبر</span>
                                </div>
                                <img src="image3.png" alt="image" className="w-19.25 h-17.25 rounded-[5px]" />
                            </div>
                            <div className="flex  justify-between gap-4">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="#003264" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M20.4999 12H3.66992" stroke="#003264" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                                <div className="flex flex-col text-[#7E7E7E] w-28 text-right self-end gap-3">
                                    <span className="text-[14px]">تیتر خبر</span>
                                    <span className="line-clamp-2 text-[12px]" dir="rtl">زیر تیتر خبر زیر تیتر خبر زیر تیتر خبر زیر تیتر خبر زیر تیتر خبر</span>
                                </div>
                                <img src="image3.png" alt="image" className="w-19.25 h-17.25 rounded-[5px]" />
                            </div>

                          </div>
                        </div>
                )}
            </div>
            
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#fff" className="hidden xl:block">
            <g clipPath="url(#clip0_3111_32716)">
            <path d="M12.1596 11.62C12.1296 11.62 12.1096 11.62 12.0796 11.62C12.0296 11.61 11.9596 11.61 11.8996 11.62C8.99957 11.53 6.80957 9.25 6.80957 6.44C6.80957 3.58 9.13957 1.25 11.9996 1.25C14.8596 1.25 17.1896 3.58 17.1896 6.44C17.1796 9.25 14.9796 11.53 12.1896 11.62C12.1796 11.62 12.1696 11.62 12.1596 11.62ZM11.9996 2.75C9.96957 2.75 8.30957 4.41 8.30957 6.44C8.30957 8.44 9.86957 10.05 11.8596 10.12C11.9096 10.11 12.0496 10.11 12.1796 10.12C14.1396 10.03 15.6796 8.42 15.6896 6.44C15.6896 4.41 14.0296 2.75 11.9996 2.75Z" fill="#7E7E7E" />
            <path d="M12.1696 22.55C10.2096 22.55 8.23961 22.05 6.74961 21.05C5.35961 20.13 4.59961 18.87 4.59961 17.5C4.59961 16.13 5.35961 14.86 6.74961 13.93C9.74961 11.94 14.6096 11.94 17.5896 13.93C18.9696 14.85 19.7396 16.11 19.7396 17.48C19.7396 18.85 18.9796 20.12 17.5896 21.05C16.0896 22.05 14.1296 22.55 12.1696 22.55ZM7.57961 15.19C6.61961 15.83 6.09961 16.65 6.09961 17.51C6.09961 18.36 6.62961 19.18 7.57961 19.81C10.0696 21.48 14.2696 21.48 16.7596 19.81C17.7196 19.17 18.2396 18.35 18.2396 17.49C18.2396 16.64 17.7096 15.82 16.7596 15.19C14.2696 13.53 10.0696 13.53 7.57961 15.19Z" fill="#7E7E7E" />
            </g>
            <defs>
            <clipPath id="clip0_3111_32716">
            <rect width="24" height="24" fill="white"/>
            </clipPath>
            </defs>
            </svg>
            <div className="relative flex items-center gap-1" >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="w-4 h-4 hidden xl:block">
                <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="#7E7E7E" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <img src="/image 1.png" alt="image"className="rounded-full hidden xl:block "/>
               
            </div>
            <div className="hidden  text-[16px] font-medium text-[#7E7E7E] xl:flex gap-6 px-2  mx-auto my-4.75">
                <div className="flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="w-4 h-4 opacity-0">
                <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="#7E7E7E" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>تماس باما</span>
                </div>
                <button className="relative" onClick={()=>setOpen((open==="about"?null:"about"))}>

                    <div className="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`w-4 h-4 text-[#7E7E7E]   ${open==="about"?"rotate-180 trans transition-all text-[#003264]  duration-300":""}`}>
                        <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className={`${open==="about"?"text-[#003264]":""}`}>درباره ما</span>
                    </div>
                    {open==="about"&&(
                        <div className="absolute right-0 mt-2  w-46.75 h-auto bg-[#F3F5F7] flex flex-col gap-4 border-t-3 border-[#003264]  z-50 justify-end p-5">
                                <div className="flex items-center  justify-between group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px]">درباره فیدار</span>
                                </div>
                                <div className="flex items-center   justify-between group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">مشتریان فیدار</span>
                                </div>
                                <div className="flex items-center w-full   justify-between group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">نمایندگی های فیدار</span>
                                </div>
                               
                               
                            
                        </div>
                    )}
                </button>
                <button  className="relative" onClick={()=>setOpen((open==="collaboration"?null:"collaboration"))}>

                    <div className="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`w-4 h-4 text-[#7E7E7E]   ${open==="collaboration"?"rotate-180 trans transition-all text-[#003264]  duration-300":""}`}>
                        <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className={`${open==="collaboration"?"text-[#003264]":""}`}>همکاری با ما</span>
                    </div>
                     {open==="collaboration"&&(
                        <div className="absolute right-0 mt-2  w-46.75 h-auto bg-[#F3F5F7] flex flex-col gap-4 border-t-3 border-[#003264]  z-50 justify-end p-5">
                                <div className="flex items-center  justify-between group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px]">دریافت نمایندگی</span>
                                </div>
                                <div className="flex items-center   justify-between group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">استخدام در فیدار</span>
                                </div>
                                <div className="flex items-center w-full   justify-between group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">درخواست همکاری</span>
                                </div>
                               
                               
                            
                        </div>
                    )}
                    
                </button>
                <button className="relative" onClick={()=>setOpen((open==="news"?null:"news"))}>

                    <div className="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`w-4 h-4 text-[#7E7E7E]   ${open==="news"?"rotate-180 trans transition-all text-[#003264]  duration-300":""}`}>
                        <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className={`${open==="news"?"text-[#003264]":""}`}>اخبار و مقالات</span>
                    </div>
                    {open==="news"&&(
                        <div className="absolute right-0 mt-2  w-46.75 h-auto bg-[#F3F5F7] flex flex-col gap-4 border-t-3 border-[#003264]  z-50 justify-end p-5">
                                <div className="flex items-center  gap-20 justify-between group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px]">اخبار</span>
                                </div>
                                <div className="flex items-center  gap-18 justify-between group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">مقالات</span>
                                </div>
                               
                               
                            
                        </div>
                    )}
                    
                </button>
                <button className="relative" onClick={()=>  setOpen(open === "services" ? null : "services")}>
 
                    <div className="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`w-4 h-4 text-[#7E7E7E]   ${open==="services"?"rotate-180 trans transition-all text-[#003264]  duration-300":""}`}>
                        <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className={`${open==="services"?"text-[#003264]":""}`}>خدمات</span>
                    </div>
                    {open==="services"&&(
                        <div className="absolute right-0 mt-2  w-46.75 h-auto bg-[#F3F5F7] flex flex-col gap-4 border-t-3 border-[#003264]  z-50 justify-end p-5">
                                <div className="flex items-center  gap-20 justify-between group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px]">آموزش</span>
                                </div>
                                <div className="flex items-center  gap-18 justify-between group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">پشتیبانی</span>
                                </div>
                                <div className="flex items-center  gap-20 justify-between group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="group-hover:text-[#003264] opacity-0 group-hover:opacity-100 text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px]">سمینار</span>
                                </div>
                                <div className="flex items-center  gap-20 justify-between group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="group-hover:text-[#003264] opacity-0 group-hover:opacity-100 text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px]">مشاوره</span>
                                </div>
                            
                        </div>
                    )}
                </button>
                <button className=" relative" onClick={()=>setOpen(open === "solution" ? null : "solution")}>

                    <div className="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`w-4 h-4 text-[#7E7E7E]   ${open==="solution"?"rotate-180 trans transition-all text-[#003264]  duration-300":""}`}>
                        <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className={`${open==="solution"?"text-[#003264]":""}`}>راهکار ها</span>
                    </div>
                     {open==="solution"&&(
                        <div className="absolute right-0 mt-2  w-46.75 h-auto bg-[#F3F5F7] flex flex-col gap-4 border-t-3 border-[#003264]  z-50 justify-end p-5">
                                <div className="flex items-center   justify-between group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px]">خدماتی و تولیدی</span>
                                </div>
                                <div className="flex items-center  justify-between group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">صنعتی</span>
                                </div>
                                 <div className="flex items-center   justify-between group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">بازرگانی</span>
                                </div>
                               
                               
                            
                        </div>
                    )}
                </button>
                <button className=" relative" onClick={()=>setOpen(open === "products" ? null : "products")}>
  
                    <div className="flex group items-center gap-1">

                        <svg xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className={`w-4 h-4 text-[#7E7E7E]   ${open==="products"?"rotate-180 trans transition-all text-[#003264]  duration-300":""}`}
                        fill="none"
                        
                        >
                        <path
                            d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            />
                        </svg>
                            <span className={`${open==="products"?"text-[#003264]":""}`}>محصولات</span>
                    </div>
                    {open==="products"&&(

                        <div className="absolute right-0 mt-2  w-178.5 h-auto bg-[#F3F5F7] flex border-t-3 border-[#003264] p-10 z-50 justify-end gap-8 ">
                            <div>
                                <div className="flex  group relative">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:text-[#003264] text-[14px]">(برنامه‌ریزی مواد مورد نیاز)MRP</span>
                                    <img src="/Group 9360.png" alt="image" className="absolute -left-30 -top-7 hidden group-hover:block group-hover:transition-all group-hover:duration-500  pointer-events-none" />
                                </div>
                            </div>
                            <div className="w-69.75 h-auto bg-[#FFFFFF] rounded-[20px] flex flex-col  items-end p-5 gap-2  ">
                                <span className="text-[#0054A6] xl:text-[16px] ">دسته بندی ها</span>
                                <span className="border border-[#ADADAD] w-full mx-9.5 self-center"></span>
                                <span className="text-[14px] flex justify-end hover:bg-[#003264]  hover:text-[#FFFFFF] hover:rounded-[20px] p-2 w-full gap-20">  
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="#fff" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="#fff" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>

                                    <span>مدیریت منابع انسانی</span>
                                            
                                </span>
                                <span className="text-[14px] flex justify-end hover:bg-[#003264]  hover:text-[#FFFFFF] hover:rounded-[20px] p-2 w-full gap-20">  
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="#fff" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="#fff" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>

                                    <span>مدیریت منابع انسانی</span>
                                            
                                </span>

                                <span className="text-[14px] flex justify-end hover:bg-[#003264]  hover:text-[#FFFFFF] hover:rounded-[20px] p-2 w-full gap-20">  
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="#fff" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="#fff" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>

                                    <span>مدیریت منابع انسانی</span>
                                            
                                </span>
                                <span className="text-[14px] flex justify-end hover:bg-[#003264]  hover:text-[#FFFFFF] hover:rounded-[20px] p-2 w-full gap-20">  
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="#fff" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="#fff" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>

                                    <span>مدیریت منابع انسانی</span>
                                            
                                </span>
                                <span className="text-[14px] flex justify-end hover:bg-[#003264]  hover:text-[#FFFFFF] hover:rounded-[20px] p-2 w-full gap-20">  
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="#fff" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="#fff" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>

                                    <span>مدیریت منابع انسانی</span>
                                            
                                </span>

 
                            </div>
                        </div>
                    )}

                </button>

                <div className="flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="w-4 h-4 opacity-0">
                <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="#7E7E7E" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>خانه</span>

                </div>
            </div>
        {/* لوگو فیدار */}
            <Image src="/Group 8382.png" alt="image" width={90} height={16} className="md:hidden absolute left-1/2 -translate-x-1/2" />
            <Image src="/04 4.png" alt="group" width={48} height={55} className="hidden md:block xl:w-12 xl:h-[54.80571365356445px] md:w-7.75 md:h-[35.4px] md:absolute md:left-1/2 md:-translate-x-1/2 xl:static xl:translate-x-0 xl:mr-0 " />
            <div >

                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#fff" className=" xl:hidden pr-2" onClick={()=>setOpenMenu((prev)=>!prev)}>
                <g clipPath="url(#clip0_4418_7904)">
                <path d="M21 5.25H3C2.59 5.25 2.25 4.91 2.25 4.5C2.25 4.09 2.59 3.75 3 3.75H21C21.41 3.75 21.75 4.09 21.75 4.5C21.75 4.91 21.41 5.25 21 5.25Z" fill="#7E7E7E" />
                <path d="M16.74 10.25H7.26001C6.85001 10.25 6.51001 9.91 6.51001 9.5C6.51001 9.09 6.85001 8.75 7.26001 8.75H16.73C17.14 8.75 17.48 9.09 17.48 9.5C17.48 9.91 17.15 10.25 16.74 10.25Z" fill="#7E7E7E" />
                <path d="M21 15.25H3C2.59 15.25 2.25 14.91 2.25 14.5C2.25 14.09 2.59 13.75 3 13.75H21C21.41 13.75 21.75 14.09 21.75 14.5C21.75 14.91 21.41 15.25 21 15.25Z" fill="#7E7E7E" />
                <path d="M16.74 20.25H7.26001C6.85001 20.25 6.51001 19.91 6.51001 19.5C6.51001 19.09 6.85001 18.75 7.26001 18.75H16.73C17.14 18.75 17.48 19.09 17.48 19.5C17.48 19.91 17.15 20.25 16.74 20.25Z" fill="#7E7E7E" />
                </g>
                <defs>
                <clipPath id="clip0_4418_7904">
                <rect width="24" height="24" fill="white"/>
                </clipPath>
                </defs>
                </svg>
                {openMenu&&(
                    <MenuMobile openMenu={openMenu} 
                    setOpenMenu={setOpenMenu} 
                    open={open} 
                    setOpen={setOpen} />
                )}
            </div>
        </div>
      </div>
    </div>
  )
}

export default Header