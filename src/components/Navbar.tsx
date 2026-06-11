import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🏢</span>
            <span className="text-xl font-bold text-gray-900">
              MeetingRoom
            </span>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              Beranda
            </Link>
            <Link
              href="/rooms"
              className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              Ruang Meeting
            </Link>
            <Link
              href="/bookings"
              className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              Booking Saya
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
