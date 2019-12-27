import AllNews from "./_components/AllNews"
import FidarInfo from "./_components/FidarInfo"
import FidarLatestNews from "./_components/FidarLatestNews"
import TechnologyNews from "./_components/TechnologyNews"
import Breadcrumb from "./_components/Breadcrumb"
export const metadata = {
  title: "اخبار فیدار ",
  description: "آخرین اخبار و مقالات فیدار"
};

const page = () => {
  return (
    <div>
      
      <Breadcrumb/>
      <FidarInfo/>
      <FidarLatestNews/>
      <TechnologyNews/>
      <AllNews/>
      
    </div>
  )
}

export default page