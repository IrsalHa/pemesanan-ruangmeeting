"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Booking {
  id: string;
  roomId: string;
  roomName: string;
  date: string;
  startTime: string;
  endTime: string;
  bookerName: string;
  purpose: string;
  createdAt: string;
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("bookings") || "[]");
    setBookings(stored.reverse());
  }, []);

  function deleteBooking(id: string) {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify([...updated].reverse()));
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Booking Saya</h1>
        <p className="text-gray-600 mt-2">Daftar ruang meeting yang sudah kamu booking.</p>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-16">
          <span className="text-5xl mb-4 block">📭</span>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Belum Ada Booking</h3>
          <p className="text-gray-600 mb-4">Kamu belum melakukan pemesanan ruang meeting.</p>
          <Link
            href="/rooms"
            className="inline-flex px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Lihat Ruang Meeting
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <h3 className="font-bold text-gray-900">{b.roomName}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  📅 {b.date} &nbsp;|&nbsp; 🕐 {b.startTime} - {b.endTime}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  👤 {b.bookerName} &nbsp;|&nbsp; 📋 {b.purpose}
                </p>
              </div>
              <button
                onClick={() => deleteBooking(b.id)}
                className="px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors shrink-0"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
