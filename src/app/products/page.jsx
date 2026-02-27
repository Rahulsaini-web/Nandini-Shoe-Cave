import Bigdiscount from "@ /components/bigdiscount/bigdiscounts";
import BrandSlider from "@ /components/brand/brand";
import CategorySection from "@ /components/categories/categorie";
import RecentlyViewed from "@ /components/recentlyviewed/recentlyviewed";
import ExperienceStores from "@ /components/storges/storage";
import React from "react";


function Products(){
    return(
        <>
        <section className="pt-50 pb-1 md:pt-26 flex flex-col lg:flex-row gap-6 items-center mx-auto"> 
        </section>
        <CategorySection/>
        <ExperienceStores/>
        <Bigdiscount/>
        <BrandSlider/>
        <RecentlyViewed/>
        </>
    )
}

export default Products;