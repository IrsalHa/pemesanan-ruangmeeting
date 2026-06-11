"use client";

import { useEffect, useState, type FormEvent } from "react";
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
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    date: "",
    startTime: "",
    endTime: "",
    bookerName: "",
    purpose: "",
  });
  const [editErrors, setEditErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("bookings") || "[]") as Booking[];
    // Backward compatibility: old bookings without status default to "pending"
    const withStatus = stored.map((b) => ({ ...b, status: b.status || "pending" }));
    setBookings(withStatus.reverse());
  }, []);

  function saveToStorage(updated: Booking[]) {
    localStorage.setItem("bookings", JSON.stringify([...updated].reverse()));
  }

  function deleteBooking(id: string) {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    saveToStorage(updated);
  }

  function updateStatus(id: string, newStatus: "approved" | "rejected") {
    const updated = bookings.map((b) =>
      b.id === id ? { ...b, status: newStatus } : b
    );
    setBookings(updated);
    saveToStorage(updated);
  }

  function startEdit(booking: Booking) {
    setEditingId(booking.id);
    setEditForm({
      date: booking.date,
      startTime: booking.startTime,
      endTime: booking.endTime,
      bookerName: booking.bookerName,
      purpose: booking.purpose,
    });
    setEditErrors({});
  }

  function cancelEdit() {
    setEditingId(null);
    setEditErrors({});
  }

  function validateEdit(currentId: string): boolean {
    const newErrors: Record<string, string> = {};

    if (!editForm.date) newErrors.date = "Tanggal wajib diisi";
    if (!editForm.startTime) newErrors.startTime = "Jam mulai wajib diisi";
    if (!editForm.endTime) newErrors.endTime = "Jam selesai wajib diisi";
    if (editForm.startTime && editForm.endTime && editForm.startTime >= editForm.endTime)
      newErrors.endTime = "Jam selesai harus setelah jam mulai";
    if (!editForm.bookerName.trim()) newErrors.bookerName = "Nama pemesan wajib diisi";
    if (!editForm.purpose.trim()) newErrors.purpose = "Keperluan wajib diisi";

    // Cek bentrok jadwal (exclude booking sendiri)
    if (editForm.date && editForm.startTime && editForm.endTime && editForm.startTime < editForm.endTime) {
      const allBookings = JSON.parse(localStorage.getItem("bookings") || "[]") as Booking[];
      const conflict = allBookings.find(
        (b) =>
          b.id !== currentId &&
          b.roomId === bookings.find((x) => x.id === currentId)?.roomId &&
          b.date === editForm.date &&
          editForm.startTime < b.endTime &&
          editForm.endTime > b.startTime
      );
      if (conflict) {
        newErrors.startTime = `Bentrok dengan booking oleh ${conflict.bookerName} (${conflict.startTime} - ${conflict.endTime})`;
      }
    }

    setEditErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function saveEdit(id: string) {
    if (!validateEdit(id)) return;

    const updated = bookings.map((b) =>
      b.id === id
        ? {
            ...b,
            date: editForm.date,
            startTime: editForm.startTime,
            endTime: editForm.endTime,
            bookerName: editForm.bookerName.trim(),
            purpose: editForm.purpose.trim(),
          }
        : b
    );
    setBookings(updated);
    saveToStorage(updated);
    setEditingId(null);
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
              className="bg-white rounded-xl border border-gray-200 p-5"
            >
              {editingId === b.id ? (
                // Mode Edit
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    saveEdit(b.id);
                  }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900">✏️ Edit Booking — {b.roomName}</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
                      <input
                        type="date"
                        value={editForm.date}
                        onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
                      />
                      {editErrors.date && <p className="text-red-500 text-xs mt-1">{editErrors.date}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Jam Mulai</label>
                      <input
                        type="time"
                        value={editForm.startTime}
                        onChange={(e) => setEditForm({ ...editForm, startTime: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
                      />
                      {editErrors.startTime && <p className="text-red-500 text-xs mt-1">{editErrors.startTime}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Jam Selesai</label>
                      <input
                        type="time"
                        value={editForm.endTime}
                        onChange={(e) => setEditForm({ ...editForm, endTime: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
                      />
                      {editErrors.endTime && <p className="text-red-500 text-xs mt-1">{editErrors.endTime}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nama Pemesan</label>
                      <input
                        type="text"
                        value={editForm.bookerName}
                        onChange={(e) => setEditForm({ ...editForm, bookerName: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
                      />
                      {editErrors.bookerName && <p className="text-red-500 text-xs mt-1">{editErrors.bookerName}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Keperluan</label>
                      <input
                        type="text"
                        value={editForm.purpose}
                        onChange={(e) => setEditForm({ ...editForm, purpose: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
                      />
                      {editErrors.purpose && <p className="text-red-500 text-xs mt-1">{editErrors.purpose}</p>}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Simpan
                    </button>
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="px-5 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              ) : (
                // Mode Lihat
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900">{b.roomName}</h3>
                      <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full ${
                        b.status === "approved" ? "bg-green-100 text-green-700" :
                        b.status === "rejected" ? "bg-red-100 text-red-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {b.status === "approved" ? "✅ Disetujui" :
                         b.status === "rejected" ? "❌ Ditolak" :
                         "⏳ Menunggu"}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      📅 {b.date} &nbsp;|&nbsp; 🕐 {b.startTime} - {b.endTime}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      👤 {b.bookerName} &nbsp;|&nbsp; 📋 {b.purpose}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0 flex-wrap">
                    {b.status === "pending" && (
                      <>
                        <button
                          onClick={() => updateStatus(b.id, "approved")}
                          className="px-4 py-2 text-sm font-medium text-green-600 border border-green-200 rounded-lg hover:bg-green-50 transition-colors"
                        >
                          ✅ Approve
                        </button>
                        <button
                          onClick={() => updateStatus(b.id, "rejected")}
                          className="px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                        >
                          ❌ Reject
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => startEdit(b)}
                      className="px-4 py-2 text-sm font-medium text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteBooking(b.id)}
                      className="px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
