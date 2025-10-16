"use client";
import React, { useEffect, useState } from "react";
import ImagesCarousel from "./image-crousel";
import ProductDetails from "./product-details";
// import { useDispatch, useSelector } from "react-redux";
// import { setProductData, setProductId, setSelectedSize, setVariantData, setVariantId } from "@/redux/slice/ProductSlice";

function Product({ productData }) {
 
  // const variantData = useSelector(state => state.product.variantData);
  // const selectedSize = useSelector(state => state.product.selectedSize);
  // const variantId = useSelector(state => state.product.selectedVariantId);
  // const dispatch = useDispatch();

  // const handleSelectSize = size => {
  //   dispatch(setSelectedSize(size));
  // };

  // const handleSelectVariant = variant => {
  //   dispatch(setVariantId(variant._id))
  //   dispatch(setVariantData(variant));
  // };

  // useEffect(() => {

  //   if(productData) {
  //     dispatch(setProductData(productData))
  //     dispatch(setProductId(productData._id))
  //   };

  //   if (!variantId) {
  //     dispatch(setVariantId(productData?.variants[0]?._id));
  //     dispatch(setVariantData(productData?.variants[0]));
  //   } else {
  //     const targetedVariant = productData?.variants?.find(
  //       variant => variant._id === variantId,
  //     );
  //     dispatch(setVariantData(targetedVariant));
  //   }
  // }, []);

  const images = [
    "https://i.pinimg.com/1200x/2d/93/cb/2d93cb1ebe6270b9181c1bdc29a8ad78.jpg",
    "https://i.pinimg.com/736x/7f/ca/70/7fca70c31955cc64c44aca5fac4d7c1b.jpg",
    "https://i.pinimg.com/1200x/19/65/41/196541541548c6c2bc0785f4b5e469f4.jpg",
    "https://i.pinimg.com/1200x/b3/30/66/b3306633728a78670b3ef3593cc0c952.jpg"
  ]

 
  

  return (
    <div className="flex flex-col lg:flex-row w-full">
      <ImagesCarousel images={images} />
      <ProductDetails 
        productData={productData} 
      />
    </div>
  );
}

export default Product;
