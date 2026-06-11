import { rooms } from "@/data/rooms";
import { notFound } from "next/navigation";
import BookingForm from "./BookingForm";

export function generateStaticParams() {
  return rooms.map((room) => ({ id: room.id }));
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const room = rooms.find((r) => r.id === id);

  if (!room) return notFound();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Info Ruangan */}
        <div>
          <div className="h-64 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center mb-6">
            <span className="text-8xl">🏢</span>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">{room.name}</h1>
          <p className="text-gray-500 mb-4">{room.floor}</p>
          <p className="text-gray-700 mb-6">{room.description}</p>

          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-3">Informasi Ruangan</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-500">Kapasitas</span>
                <span className="font-medium text-gray-900">{room.capacity} orang</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Lokasi</span>
                <span className="font-medium text-gray-900">{room.floor}</span>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <h3 className="font-semibold text-gray-900 mb-3">Fasilitas</h3>
            <div className="flex flex-wrap gap-2">
              {room.facilities.map((f) => (
                <span
                  key={f}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 text-sm font-medium rounded-lg"
                >
                  ✓ {f}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Form Booking */}
        <div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Booking Ruangan
            </h2>
            <BookingForm roomId={room.id} roomName={room.name} />
          </div>
        </div>
      </div>
    </div>
  );
}
