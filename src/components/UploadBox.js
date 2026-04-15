"use client";
import { useState } from "react";
import { extractColors } from "@/lib/extractColors";

export default function UploadBox(){
    const [image, setImage] = useState(null);
    const [colors, setColors] = useState([]);
    const [copied, setCopied] = useState(null);

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];

        if(file){
            const imageUrl = URL.createObjectURL(file);
            setImage(imageUrl);
            const extracted = await extractColors(imageUrl);
            setColors(extracted.filter(Boolean));
        }
    };
    return(
        <div className="text-center">

            {!image ? (
                <div className="border-2 border-dashed border-gray-300 rounded-2x1 p-10 w-[500px]">
                    <p className="text-lg font-medium mb-2">
                        Drop your Image here
                    </p>
                    <p className="text-sm text-gray-500 mb-6">
                        or click to upload
                    </p>
                 <label className="bg-black text-white px-5 py-2 rounded-full cursor-pointer">
                    Upload Image
                    <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    />
                    </label>   
                    <p className="text-xs tet-gray-400  mt-4">
                        JPG, PNG, WEBP supported
                    </p>
                    </div>
            ) : (
                <>
                <img
                src={image}
                alt="preview"
                className="w-[500px] rounded-2xl shadow-lg"
                />
                
                <div className="flex gap-5 justify-center flex-wrap max-w-[500px]">
  {colors.map((color, index) => (
    <div
      key={index}
      className="flex flex-col items-center cursor-pointer"
      onClick={() => {
  navigator.clipboard.writeText(color);
  setCopied(color);

  setTimeout(() => {
    setCopied(null);
  }, 1000);
}}
    >
      <div
        className="w-14 h-14 rounded-xl shadow hover:scale-110 transition duration-200"
        style={{ backgroundColor: color }}
      />

      <p className="text-xs mt-2 text-gray-600">
  {copied === color ? "Copied!" : color}
</p>
    </div>
  ))}
</div>
               </> 
            )
        
        }
        </div>
    );
}