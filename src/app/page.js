import Navbar from "@/components/Navbar";
import UploadBox from "@/components/UploadBox";



export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 ">
      <Navbar />
      <div className="flex items-center justify-center h-[80vh]">
        <UploadBox />
      </div>
    </main>
  );
}