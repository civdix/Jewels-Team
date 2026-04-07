"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import CustomHeading from "@/components/ui/heading/custom-heading";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY,
});

const LOADING_QUOTES = [
  {
    lang: "English",
    text: "Jewelry is the most transformative thing you can wear. - Iris Apfel",
  },
  {
    lang: "English",
    text: "A diamond is forever.",
  },
  {
    lang: "Hindi",
    text: "आभूषण केवल सजावट नहीं, आत्मविश्वास की चमक हैं।",
  },
  {
    lang: "Hindi",
    text: "सोना आग में तपकर निखरता है।",
  },
];

const TRY_ON_PRODUCTS = [
  "69b6553923f47b196238f6bb9d1f080d.jpg",
  "7f12615ae8b7c7afb3bd83c4c996a119.jpg",
  "90dfb29cfc4e1df7c98e3b2353e8cb01.jpg",
  "9882cbc414d593002dc1ea521d9f4ddd.jpg",
  "b1ba53e423d4c26de11354a1e2a74d70.jpg",
  "be6cfb4b37f9cbaea6f5bdb8190edd6d.jpg",
  "e529c2b9eb42a8e6f723083162aa5aee.jpg",
  "f6d58cb4d39cf94143e58f5ff12b77a8.jpg",
  "nechklace green 2.jfif",
  "necklace2.jfif",
];

function getMimeType(fileName) {
  const lower = fileName.toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  return "image/jpeg";
}

function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result || "";
      resolve(String(result).split(",")[1]);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function VirtualTryOn({
  heading = "Virtual Try On",
  details = "Select a jewelry design, upload your image, and generate a realistic try-on preview.",
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState(null);
  const [previewSource, setPreviewSource] = useState("Upload your photo to see it here.");
  const [userImageBase64, setUserImageBase64] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [prompt, setPrompt] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(TRY_ON_PRODUCTS[0]);
  const [selectedProductBase64, setSelectedProductBase64] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const selectedProductPath = useMemo(
    () => `/image/tryonai/${encodeURIComponent(selectedProduct)}`,
    [selectedProduct]
  );

  useEffect(() => {
    let isActive = true;

    const loadSelectedProduct = async () => {
      try {
        const response = await fetch(selectedProductPath);
        const blob = await response.blob();
        const file = new File([blob], selectedProduct, { type: blob.type || getMimeType(selectedProduct) });
        const base64 = await toBase64(file);
        if (isActive) {
          setSelectedProductBase64(base64);
        }
      } catch (error) {
        console.error("Unable to load selected product image", error);
        if (isActive) {
          setSelectedProductBase64(null);
        }
      }
    };

    loadSelectedProduct();

    return () => {
      isActive = false;
    };
  }, [selectedProduct, selectedProductPath]);

  useEffect(() => {
    if (!preview) {
      setPreviewSource("Upload your photo to see it here.");
      return undefined;
    }

    setPreviewSource(preview);

    return () => {
      URL.revokeObjectURL(preview);
    };
  }, [preview]);

  useEffect(() => {
    if (!isGenerating) return undefined;

    const timer = window.setInterval(() => {
      setQuoteIndex((current) => (current + 1) % LOADING_QUOTES.length);
    }, 2400);

    return () => window.clearInterval(timer);
  }, [isGenerating]);

  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const nextPreview = URL.createObjectURL(file);
    setPreview((currentPreview) => {
      if (currentPreview) {
        URL.revokeObjectURL(currentPreview);
      }
      return nextPreview;
    });
    const base64 = await toBase64(file);
    setUserImageBase64(base64);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleImageChange({ target: { files: [file] } });
    }
  };

  const loadingQuote = LOADING_QUOTES[quoteIndex];

  const generateImage = async () => {
    if (!selectedProductBase64) {
      alert("Please select a jewelry image first.");
      return;
    }

    if (!userImageBase64) {
      alert("Please upload your image first.");
      return;
    }

    try {
      setIsGenerating(true);

      const contents = [
        {
          inlineData: {
            mimeType: getMimeType(selectedProduct),
            data: selectedProductBase64,
          },
        },
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: userImageBase64,
          },
        },
        {
          text:
            prompt ||
            "Place the jewelry naturally on the person in the uploaded image. Keep skin tone, lighting, and perspective realistic.",
        },
      ];

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-image",
        contents,
      });

      const parts = response?.candidates?.[0]?.content?.parts || [];
      const imagePart = parts.find((part) => part.inlineData);

      if (imagePart?.inlineData?.data) {
        setImageUrl(`data:image/jpeg;base64,${imagePart.inlineData.data}`);
      }
    } catch (error) {
      console.error("Error generating image:", error);
      alert("Something went wrong while generating the image.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="px-4 md:px-8 py-8">
      <CustomHeading text={heading} />
      <p className="max-w-3xl mx-auto text-center text-sm md:text-base text-gray-600 mb-8">{details}</p>

      <div className="max-w-7xl mx-auto grid grid-cols-1 gap-6 xl:grid-cols-[1.05fr_1fr_1fr]">
        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
          <h3 className="font-semibold mb-3">Choose Jewelry</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-2 gap-3 max-h-[520px] overflow-auto pr-1">
            {TRY_ON_PRODUCTS.map((item) => {
              const src = `/image/tryonai/${encodeURIComponent(item)}`;
              const active = selectedProduct === item;

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSelectedProduct(item)}
                  className={`rounded-lg border p-2 text-left transition ${
                    active ? "border-blue-600 ring-2 ring-blue-200" : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <Image
                    src={src}
                    width={240}
                    height={240}
                    alt={item}
                    className="rounded-md w-full h-24 sm:h-28 object-cover"
                  />
                  <p className="text-xs mt-2 truncate">{item}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm flex flex-col gap-4">
          <h3 className="font-semibold mb-3">Upload Your Image</h3>
          <div
            className={`relative min-h-[360px] sm:min-h-[420px] overflow-hidden border-2 border-dashed rounded-2xl transition-colors ${
              isDragging ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-gray-50"
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {preview ? (
              <div className="absolute inset-0">
                <Image
                  src={previewSource}
                  alt="Uploaded preview"
                  fill
                  sizes="(max-width: 1280px) 100vw, 33vw"
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <p className="text-sm font-medium">Original upload</p>
                  <p className="text-xs text-white/80">This preview fills the drop area so you can check the framing quickly.</p>
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-[360px] sm:min-h-[420px] flex-col items-center justify-center p-6 text-center">
                <input
                  id="tryon-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="sr-only"
                />
                <label
                  htmlFor="tryon-upload"
                  className="cursor-pointer rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-100"
                >
                  Choose image
                </label>
                <p className="mt-4 text-sm text-gray-600">Or drag and drop your image here</p>
                <p className="text-xs text-gray-500">JPG, JPEG, PNG, WEBP</p>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Optional prompt for styling"
              className="border border-gray-300 mt-1 p-3 w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200"
            />

            <button
              onClick={generateImage}
              disabled={isGenerating}
              className="w-full px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isGenerating ? "Generating..." : "Generate Try-On"}
            </button>

            {isGenerating && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                <p className="font-medium">{loadingQuote.lang}</p>
                <p className="mt-1">{loadingQuote.text}</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
          <h3 className="font-semibold mb-3">Result</h3>
          <div className="space-y-4">
            {imageUrl && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Virtual Try-On Output</p>
                <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 aspect-[4/5] sm:aspect-[3/4]">
                  <Image
                    src={imageUrl}
                    alt="Merged result"
                    fill
                    sizes="(max-width: 1280px) 100vw, 33vw"
                    className="object-cover"
                    unoptimized
                  />
                </div>
              </div>
            )}

            {!preview && !imageUrl && (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-6 text-sm text-gray-500">
                Your uploaded photo and the generated output will appear here after generation.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
