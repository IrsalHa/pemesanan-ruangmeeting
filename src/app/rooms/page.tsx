import Link from "next/link";
import { rooms } from "@/data/rooms";

export default function RoomsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Daftar Ruang Meeting</h1>
        <p className="text-gray-600 mt-2">
          Pilih ruang meeting yang sesuai kebutuhanmu.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <div
            key={room.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
              <span className="text-6xl">🏢</span>
            </div>
            <div className="p-5">
              <h2 className="text-xl font-bold text-gray-900 mb-1">
                {room.name}
              </h2>
              <p className="text-sm text-gray-500 mb-3">{room.floor}</p>
              <p className="text-sm text-gray-600 mb-4">{room.description}</p>

              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-medium text-gray-700">👥 {room.capacity} orang</span>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {room.facilities.map((f) => (
                  <span
                    key={f}
                    className="inline-block px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-700 rounded-full"
                  >
                    {f}
                  </span>
                ))}
              </div>

              <Link
                href={`/rooms/${room.id}`}
                className="block w-full text-center px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Lihat Detail & Booking
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
