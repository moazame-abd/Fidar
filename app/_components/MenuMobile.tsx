"use client";
import { useState } from "react";

type ChildProps = {
  openMenu: boolean;
  setOpenMenu: React.Dispatch<React.SetStateAction<boolean>>;
  open :"services" | "products" |"news"|"collaboration"|"about"|"solution"|"lan"| null;
  setOpen: React.Dispatch<React.SetStateAction<"services" | "products" |"news"|"collaboration"|"about"|"solution"|"lan"| null>>;
};

const MenuMobile = ({openMenu,setOpenMenu,open,setOpen}:ChildProps) => {
  return (
    <div className="absolute left-2 gap-5 right-2 md:top-12 z-50 bg-[#F3F5F7] flex flex-col  border-t-3 h-auto p-5 border-[#003264]  xl:hidden">
        <div className="flex justify-between items-center px-6 text-[#7E7E7E]">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#7E7E7E] opacity-0  ">
            <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span >خانه</span>
        </div>
        <div className="flex justify-between items-center px-6 text-[#7E7E7E]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`w-4 h-4 text-[#7E7E7E]   ${open==="products"?"rotate-180 trans transition-all text-[#003264]  duration-300":""}`}>
            <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className={`${open==="products"?"text-[#003264]":""}`}>محصولات</span>
        </div>
        <div className="flex flex-col">

            <div className="flex justify-between items-center px-6 text-[#7E7E7E]" onClick={()=>setOpen((open==="solution"?null:"solution"))}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`w-4 h-4 text-[#7E7E7E]   ${open==="solution"?"rotate-180 trans transition-all text-[#003264]  duration-300":""}`}>
                <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className={`${open==="solution"?"text-[#003264]":""}`}>راهکار ها</span>
            </div>
            {open==="solution"&&(
                <div className="bg-[#F9F9F9] w-full mr-5 h-auto flex flex-col p-10 gap-4">
                                <div className=" flex items-center justify-end   gap-10 group relative ">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px]">خدماتی و تولیدی</span>
                                </div>
                                <div className="flex items-center justify-end   gap-10 group relative ">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">صنعتی</span>
                                </div>
                                 <div className="flex items-center justify-end   gap-10 group relative ">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">بازرگانی</span>
                                </div>

                </div>
            )}
        </div>
        <div className="flex flex-col">
            <div className="flex justify-between items-center px-6 text-[#7E7E7E]" onClick={()=>setOpen((open==="services"?null:"services"))}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`w-4 h-4 text-[#7E7E7E]   ${open==="services"?"rotate-180 trans transition-all text-[#003264]  duration-300":""}`}>
                <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className={`${open==="services"?"text-[#003264]":""}`}>خدمات</span>
            </div>
            {open==="services"&&(
                <div className="bg-[#F9F9F9] w-full mr-5 h-auto flex flex-col p-10 gap-4">
                                <div className=" flex items-center justify-end   gap-10 group relative ">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px]">آموزش</span>
                                </div>
                                <div className="flex items-center justify-end   gap-10 group relative ">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">پشتیبانی</span>
                                </div>
                                 <div className="flex items-center justify-end   gap-10 group relative ">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">سمینار</span>
                                </div>
                                <div className="flex items-center justify-end   gap-10 group relative ">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">مشاوره</span>
                                </div>

                </div>
            )}
        </div>
        <div className="flex flex-col">

            <div className="flex justify-between items-center px-6 text-[#7E7E7E]" onClick={()=>setOpen((open==="news"?null:"news"))}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`w-4 h-4 text-[#7E7E7E]   ${open==="news"?"rotate-180 trans transition-all text-[#003264]  duration-300":""}`}>
                <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className={`${open==="news"?"text-[#003264]":""}`}>اخبار و مقالات</span>
            </div>
            {open==="news"&&(
                <div className="bg-[#F9F9F9] w-full mr-5 h-auto flex flex-col p-10 gap-4">
                                <div className=" flex items-center justify-end   gap-10 group relative ">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px]">اخبار</span>
                                </div>
                                <div className="flex items-center justify-end   gap-10 group relative ">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">مقالات</span>
                                </div>
                                 

                </div>
            )}
        </div>
        <div className="flex flex-col">

            <div className="flex justify-between items-center px-6 text-[#7E7E7E]" onClick={()=>setOpen((open==="collaboration"?null:"collaboration"))}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`w-4 h-4 text-[#7E7E7E]   ${open==="collaboration"?"rotate-180 trans transition-all text-[#003264]  duration-300":""}`}>
                <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className={`${open==="collaboration"?"text-[#003264]":""}`}>همکاری با ما</span>
            </div>
            {open==="collaboration"&&(
                <div className="bg-[#F9F9F9] w-full mr-5 h-auto flex flex-col p-10 gap-4">
                                <div className=" flex items-center justify-end   gap-10 group relative ">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px]">دریافت نمایندگی</span>
                                </div>
                                <div className="flex items-center justify-end   gap-10 group relative ">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">استخدام در فیدار</span>
                                </div>
                                 <div className="flex items-center justify-end   gap-10 group relative ">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">درخواست همکاری</span>
                                </div>
                               

                </div>
            )}
        </div>
        <div className="flex flex-col">

            <div className="flex justify-between items-center px-6 text-[#7E7E7E]" onClick={()=>setOpen((open==="about"?null:"about"))}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`w-4 h-4 text-[#7E7E7E]   ${open==="about"?"rotate-180 trans transition-all text-[#003264]  duration-300":""}`}>
                <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className={`${open==="about"?"text-[#003264]":""}`}>درباره ما</span>
            </div>
            {open==="about"&&(
                <div className="bg-[#F9F9F9] w-full mr-5 h-auto flex flex-col p-10 gap-4">
                                <div className=" flex items-center justify-end   gap-10 group relative ">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px]">درباره فیدار</span>
                                </div>
                                <div className="flex items-center justify-end   gap-10 group relative ">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">مشتریان فیدار</span>
                                </div>
                                 <div className="flex items-center justify-end   gap-10 group relative ">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 group-hover:text-[#003264] text-[#7E7E7E]">
                                    <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"  />
                                    <path d="M20.4999 12H3.66992" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" className="group-hover:text-[#003264] text-[#7E7E7E]" />
                                    </svg>

                                    <span className="  text-[#7E7E7E] group-hover:transition-all  group-hover:duration-300  group-hover:text-[#003264] text-[14px] ">نمایندگی های فیدار</span>
                                </div>
                               

                </div>
            )}
        </div>
        <div className="flex justify-between items-center px-6 text-[#7E7E7E]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`w-4 h-4 text-[#7E7E7E] opacity-0  `}>
            <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span >تماس با ما</span>
        </div>
        <div className="flex justify-between items-center px-6 text-[#7E7E7E]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`w-4 h-4 text-[#7E7E7E]   ${open===null?"rotate-180 trans transition-all text-[#003264]  duration-300":""}`}>
            <path d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="flex gap-1">
                <span>فارسی</span>
                <img src="/image 2.png" alt="image"className="rounded-full"/>

            </div>
        </div>
        <div className="w-full mx-auto px-5 border border-[#ADADAD]"></div>
        <div className="flex flex-col mx-auto md:mx-0 gap-4 md:justify-between md:flex-row">
            <div className="w-[230.0833282470703px] h-11 relative flex items-center bg-[#FEFEFE] rounded-[10px] order-2 md:order-1 ">
        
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
                    placeholder="دنبال چی میگردی؟"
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
            <button className="order-1 md:order-2 w-48.75 h-11 rounded-[50px] mx-auto md:mx-0 bg-[#0054A6] flex justify-center items-center">ورود به پورتال مشتریان</button>
        </div>
    </div>
  )
}

export default MenuMobile