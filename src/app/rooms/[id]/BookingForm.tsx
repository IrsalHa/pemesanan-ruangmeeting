"use client";

import { useState, type FormEvent } from "react";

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

interface BookingFormProps {
  roomId: string;
  roomName: string;
}

export default function BookingForm({ roomId, roomName }: BookingFormProps) {
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [bookerName, setBookerName] = useState("");
  const [purpose, setPurpose] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  function validate(): boolean {
    const newErrors: Record<string, string> = {};

    if (!date) newErrors.date = "Tanggal wajib diisi";
    if (!startTime) newErrors.startTime = "Jam mulai wajib diisi";
    if (!endTime) newErrors.endTime = "Jam selesai wajib diisi";
    if (startTime && endTime && startTime >= endTime)
      newErrors.endTime = "Jam selesai harus setelah jam mulai";
    if (!bookerName.trim()) newErrors.bookerName = "Nama pemesan wajib diisi";
    if (!purpose.trim()) newErrors.purpose = "Keperluan wajib diisi";

    // Cek bentrok jadwal
    if (date && startTime && endTime && startTime < endTime) {
      const existing = JSON.parse(localStorage.getItem("bookings") || "[]") as Booking[];
      const conflict = existing.find(
        (b) =>
          b.roomId === roomId &&
          b.date === date &&
          startTime < b.endTime &&
          endTime > b.startTime
      );
      if (conflict) {
        newErrors.startTime = `Bentrok dengan booking oleh ${conflict.bookerName} (${conflict.startTime} - ${conflict.endTime})`;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    // Simpan ke localStorage (simulasi)
    const booking = {
      id: `booking-${Date.now()}`,
      roomId,
      roomName,
      date,
      startTime,
      endTime,
      bookerName: bookerName.trim(),
      purpose: purpose.trim(),
      createdAt: new Date().toISOString(),
    };

    const existing = JSON.parse(localStorage.getItem("bookings") || "[]");
    existing.push(booking);
    localStorage.setItem("bookings", JSON.stringify(existing));

    setSuccess(true);
    setDate("");
    setStartTime("");
    setEndTime("");
    setBookerName("");
    setPurpose("");
  }

  if (success) {
    return (
      <div className="text-center py-8">
        <span className="text-5xl mb-4 block">✅</span>
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          Booking Berhasil!
        </h3>
        <p className="text-gray-600 mb-4">
          Ruang <strong>{roomName}</strong> berhasil di-booking.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Booking Lagi
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Tanggal
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
        />
        {errors.date && (
          <p className="text-red-500 text-xs mt-1">{errors.date}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Jam Mulai
          </label>
          <input
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
          />
          {errors.startTime && (
            <p className="text-red-500 text-xs mt-1">{errors.startTime}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Jam Selesai
          </label>
          <input
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
          />
          {errors.endTime && (
            <p className="text-red-500 text-xs mt-1">{errors.endTime}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nama Pemesan
        </label>
        <input
          type="text"
          value={bookerName}
          onChange={(e) => setBookerName(e.target.value)}
          placeholder="Masukkan nama"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900 placeholder-gray-400"
        />
        {errors.bookerName && (
          <p className="text-red-500 text-xs mt-1">{errors.bookerName}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Keperluan
        </label>
        <textarea
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          placeholder="Jelaskan keperluan meeting"
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none text-gray-900 placeholder-gray-400"
        />
        {errors.purpose && (
          <p className="text-red-500 text-xs mt-1">{errors.purpose}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
      >
        Booking Sekarang
      </button>
    </form>
  );
}
