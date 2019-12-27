"use client";
import { useMemo, useState } from "react";
import NewsCardAll from "./NewsCardAll";
import Pagination from "./Pagination";
import Search from "./Search";
import Image from "next/image";


const PER_PAGE = 4;

const AllNews = () => {
  const [page, setPage] = useState(1);

 
  const items = useMemo(() => Array.from({ length: 7 }), []); 

  const totalPages = Math.max(1, Math.ceil(items.length / PER_PAGE));

  const safePage = Math.min(page, totalPages);

  const start = (safePage - 1) * PER_PAGE;
  const currentItems = items.slice(start, start + PER_PAGE);

  return (
    <div className="flex flex-col items-center mx-auto gap-20">
      <div className="flex items-center">
        <h1 className="text-[#020059] md:text-[24px] text-[20px] xl:text-[32px] font-black">
          همه اخبار
        </h1>
        <Image src="/Group 8494.png" alt="image" width={52} height={56} />
      </div>

      <Search />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {currentItems.map((_, idx) => (
          <NewsCardAll key={`${safePage}-${idx}`} />
        ))}
      </div>

      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        onChange={setPage}
        className="mt-2"
      />
    </div>
  );
};

export default AllNews;
