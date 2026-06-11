"use client";

import { useState } from "react";
import Link from "next/link";
import { rooms, type Room } from "@/data/rooms";

export default function RoomsPage() {
  const [search, setSearch] = useState("");
  const [minCapacity, setMinCapacity] = useState("");
  const [selectedFacility, setSelectedFacility] = useState("");

  // Kumpulkan semua fasilitas unik
  const allFacilities = Array.from(
    new Set(rooms.flatMap((r) => r.facilities))
  ).sort();

  const filtered = rooms.filter((room) => {
    const matchSearch =
      !search ||
      room.name.toLowerCase().includes(search.toLowerCase()) ||
      room.description.toLowerCase().includes(search.toLowerCase());

    const matchCapacity =
      !minCapacity || room.capacity >= parseInt(minCapacity);

    const matchFacility =
      !selectedFacility || room.facilities.includes(selectedFacility);

    return matchSearch && matchCapacity && matchFacility;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Daftar Ruang Meeting
        </h1>
        <p className="text-gray-600 mt-2">
          Pilih ruang meeting yang sesuai kebutuhanmu.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-8 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="🔍 Cari nama ruangan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900 placeholder-gray-400"
          />
        </div>
        <div className="w-full sm:w-40">
          <select
            value={minCapacity}
            onChange={(e) => setMinCapacity(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
          >
            <option value="">Kapasitas</option>
            <option value="5">≥ 5 orang</option>
            <option value="10">≥ 10 orang</option>
            <option value="20">≥ 20 orang</option>
            <option value="30">≥ 30 orang</option>
          </select>
        </div>
        <div className="w-full sm:w-48">
          <select
            value={selectedFacility}
            onChange={(e) => setSelectedFacility(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
          >
            <option value="">Semua Fasilitas</option>
            {allFacilities.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Hasil Filter */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <span className="text-5xl mb-4 block">🔍</span>
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            Ruangan Tidak Ditemukan
          </h3>
          <p className="text-gray-600">
            Coba ubah filter atau kata kunci pencarian.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((room) => (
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
                <p className="text-sm text-gray-600 mb-4">
                  {room.description}
                </p>

                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-medium text-gray-700">
                    👥 {room.capacity} orang
                  </span>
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
      )}
    </div>
  );
}
