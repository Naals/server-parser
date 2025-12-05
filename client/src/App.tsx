import FileUploader from "./components/FileUploader";
import Stats from "./components/Stats";
import Recent from "./components/Recent";

export default function App() {
    return (
        <div className="min-h-screen bg-gray-100 p-10 font-sans">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-4xl font-bold text-gray-800 mb-10">
                    Payments Dashboard
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FileUploader />
                    <Stats />
                </div>

                <div className="mt-10">
                    <Recent />
                </div>
            </div>
        </div>
    );
}
