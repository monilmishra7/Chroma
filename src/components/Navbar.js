import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";

export default function Navbar(){
    return (
        <div className="w-full flex justify-between items-center px-8 py-9">
          <div className="text-lg font-semibold">
            Chroma
          </div>

          <div className="flex gap-6 text-sm text-gray-600">
            <button>Gallery</button>
            <button>Community</button>
            <button className="bg-black text-white px-4 py-1.5 rounder-full">
                Login
            </button>
          </div>
        </div>
    );
}