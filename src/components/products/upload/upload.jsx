// pages/upload.js
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import CustomNavbar from "@/components/layout/bars/navbar/custom/custom-navbar";
import useUploadToCloudinary from "@/hooks/cloudinary/useUploadToCloudinary";
import axios from "axios";

export default function UploadPage() {
  const Router = useRouter();
  const { uploadMultipleMedia } = useUploadToCloudinary();

  // Core product metadata
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("candles");

  // Pricing fields
  const [price, setPrice] = useState("");
  const [mrp, setMrp] = useState("");
  const [costPrice, setCostPrice] = useState("");
  // Media uploads
  const [videos, setVideos] = useState([]);

  const [variantColor, setVariantColor] = useState("");
  const [variantQty, setVariantQty] = useState(1);
  const [variantImage, setVariantImage] = useState([]);
  const [variants, setVariants] = useState([]);

  const [loading, setLoading] = useState(false);


  function handleVideoChange(e) {
    const files = Array.from(e.target.files);
  setVideos((prev) => [...prev, ...files]);
  }

  function handleVariantImage(e) {
    const files = Array.from(e.target.files);
    setVariantImage((prev) => [...prev, ...files]);
  }

  function addVariant() {
    if (!variantImage) return;
    setVariants((prev) => [
      ...prev,
      {
        color: variantColor,
        quantity: variantQty,
        images: variantImage,
      },
    ]);
    setVariantImage([]);
    setVariantQty(1);
    setVariantColor("");
  }

  function removeVariant(idx) {
    setVariants((prev) => prev.filter((_, i) => i !== idx));
  }

  const handleUploadProduct = async () => {
    let updatedVariants = [];
    let updatedVideos = [];

    console.log("in the func");

    try {
      if (variants.length > 0) {
        updatedVariants = await Promise.all(
          variants.map(async (variant) => {
            const images = await uploadMultipleMedia(variant.images, "image");
            return {
              ...variant,
              images,
            };
          })
        );
      }


      if (videos.length > 0) {
        updatedVideos = await uploadMultipleMedia(videos, "video");
      }

      const data = {
        title,
        category,
        description,
        price,
        mrp,
        costPrice,
        rating: 4.5,
        variants: updatedVariants,
        videos: updatedVideos,
      };

      console.log("data is: ", data);

      const result = await axios.post(
        "http://192.168.29.100:8000/api/v1/products/upload",
        data
      );

      console.log("result of upload is : ", result.data);

      if (result.data.success) {
        // dispatch(resetAddProductSlice());
        // setVisible(true);
        // setResponse("Product uploaded successfully");
      } else {
        // setResponse("Failed to upload product");
        // setVisible(true);
      }
    } catch (error) {
      console.log("error is occuring", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <CustomNavbar customText={"Upload Product"} />
      <div className="bg-light-background py-2 sm:px-6 lg:px-8">
        <div className="max-w-3xl bg-white p-4 shadow rounded-lg">
          <h1 className="text-xl font-medium text-slate-900 mb-6">
            Add New Product
          </h1>

            {/* Basic Info */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-700 mb-1">
                  Product Name
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-700 mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500"
                >
                  <option value="candles">Candles</option>
                  <option value="gifts">Gifts</option>
                  <option value="decor">Home Decor</option>
                </select>
              </div>
            </div>

            {/* Pricing */}
            <div className="space-y-4">
              <h2 className="text-lg font-medium text-slate-800">Pricing</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="number"
                  placeholder="Price (INR)"
                  min="0"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                
                  className="border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500"
                />
                <input
                  type="number"
                  placeholder="MRP (INR)"
                  min="0"
                  step="0.01"
                  value={mrp}
                  onChange={(e) => setMrp(e.target.value)}
                  className="border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500"
                />
                <input
                  type="number"
                  placeholder="Cost Price (INR)"
                  min="0"
                  step="0.01"
                  value={costPrice}
                  onChange={(e) => setCostPrice(e.target.value)}
                  className="border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Media Upload */}
            <div className="space-y-4">
              <h2 className="text-lg font-medium text-slate-800">Media</h2>
              <div className="flex items-center space-x-4">
                <label
                  htmlFor="product-video"
                  className="inline-block px-4 py-2 bg-cta text-white rounded cursor-pointer hover:bg-slate-700 text-sm"
                >
                  + Video
                </label>
                <input
                  id="product-video"
                  type="file"
                  multiple
                  accept="video/*"
                  className="sr-only"
                  onChange={handleVideoChange}
                />
              </div>
              {videos.map((video, idx) => (
                <video
                  key={idx}
                  src={URL.createObjectURL(video)}
                  controls
                  className="mt-2 w-52 h-48 object-cover rounded border border-gray-200"
                />
              ))}
            </div>

            {/* Variants */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium text-slate-800">Variants</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                <div>
                  <label className="block text-sm text-slate-700 mb-1">
                    Color
                  </label>
                  <input
                    type="text"
                    value={variantColor}
                    onChange={(e) => setVariantColor(e.target.value)}
                    className="w-full border border-gray-200 rounded px-3 py-2 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-700 mb-1">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={variantQty}
                    onChange={(e) => setVariantQty(Number(e.target.value))}
                    className="w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-700 mb-1">
                    Image
                  </label>
                  <div className="flex items-center space-x-2">
                    {variantImage.map((img, i) => (
                      <img
                        src={URL.createObjectURL(img)}
                        key={i}
                        alt="var"
                        className="h-12 w-12 object-cover rounded border border-gray-200"
                      />
                    ))}
                    <label
                      htmlFor="variant-image"
                      className="px-3 py-1 bg-cta text-white rounded cursor-pointer hover:bg-indigo-700 text-sm"
                    >
                      + Upload
                    </label>
                    <input
                      id="variant-image"
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      multiple
                      onChange={handleVariantImage}
                    />
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={addVariant}
                className="mt-2 inline-block text-sm text-cta hover:underline"
              >
                Add Variant
              </button>

              {/* List of added variants */}
              {variants.map((v, i) => (
                <div
                  key={i}
                  className="mt-4 flex items-center space-x-4 p-3 border border-gray-200 rounded"
                >
                  {v.images?.map((src, i) => (
                    <img
                      key={i}
                      src={URL.createObjectURL(src)}
                      alt={`img-${i}`}
                      className="h-20 w-20 object-cover rounded border border-gray-200"
                    />
                  ))}
                  <div className="flex-1 text-sm text-slate-700">
                    Color: {v.color} · Qty: {v.quantity}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeVariant(i)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Submit */}
            <div>
              <button
                onClick={handleUploadProduct}
                type="submit"
                className="w-full py-3 bg-black text-white font-medium "
              >
                {loading ? "Loading...." : "Upload Product"}
              </button>
            </div>
        </div>
      </div>
    </div>
  );
}
