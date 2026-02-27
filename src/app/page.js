import SaleBanner from "@ /components/banner";
import BigDiscount from "@ /components/bigdiscount/bigdiscounts";
import BrandSlider from "@ /components/brand/brand";
import CategorySection from "@ /components/categories/categorie";
import Discover from "@ /components/discover/discover";
import HappyCustomer from "@ /components/happycustomer/happycustomers";
import Homedecor from "@ /components/homedecor/homedecor";
import HomeFurnishing from "@ /components/homefurniture/homefurnishing";
import ImageSlider from "@ /components/imageslider/imageslider";
import RecentlyViewed from "@ /components/recentlyviewed/recentlyviewed";
import Slider from "@ /components/slider/slider";
import Slidervideo from "@ /components/slidervideo/slidervideo";
import ExperienceStores from "@ /components/storges/storage";
import Toprated from "@ /components/toprated/toprated";


export default function Home() {
  return (
    <>
      <Slider />
      <SaleBanner />
      <CategorySection />
      <ExperienceStores />
      <BrandSlider/>
      <Discover/>
      <Toprated/>
      <BigDiscount/>
      <ImageSlider/>
      <Slidervideo/>
      <Homedecor/>
      <HomeFurnishing/>
      <HappyCustomer/>
      <RecentlyViewed/>
    </>
  )
}
