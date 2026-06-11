import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
          Pemesanan Ruang Meeting
        </h1>
        <p className="text-lg text-gray-600 mb-10">
          Cari ruang meeting yang tersedia, pilih jadwal, dan booking dengan
          mudah. Semua dalam satu tempat.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/rooms"
            className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
          >
            Lihat Ruang Meeting
          </Link>
          <Link
            href="/bookings"
            className="inline-flex items-center justify-center px-8 py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100 transition-colors"
          >
            Lihat Booking
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 max-w-4xl w-full">
        <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <span className="text-4xl mb-3 block">🔍</span>
          <h3 className="font-semibold text-gray-900 mb-2">Cari Ruangan</h3>
          <p className="text-sm text-gray-600">
            Lihat daftar ruang meeting beserta kapasitas dan fasilitasnya.
          </p>
        </div>
        <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <span className="text-4xl mb-3 block">📅</span>
          <h3 className="font-semibold text-gray-900 mb-2">Pilih Jadwal</h3>
          <p className="text-sm text-gray-600">
            Tentukan tanggal dan waktu yang kamu butuhkan.
          </p>
        </div>
        <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <span className="text-4xl mb-3 block">✅</span>
          <h3 className="font-semibold text-gray-900 mb-2">Booking Langsung</h3>
          <p className="text-sm text-gray-600">
            Isi form dan langsung dapat konfirmasi booking.
          </p>
        </div>
      </div>
    </div>
  );
}
