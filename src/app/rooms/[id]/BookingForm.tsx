"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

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

interface BookingFormProps {
  roomId: string;
  roomName: string;
}

const initialForm = {
  date: "",
  startTime: "",
  endTime: "",
  bookerName: "",
  purpose: "",
};

type BookingFormState = typeof initialForm;

function loadBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("bookings") || "[]") as Booking[];
  } catch {
    return [];
  }
}

function toMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function isNowAfterDateTime(date: string, time: string) {
  const now = new Date();
  const current = new Date(`${date}T${time}:00`);
  return current.getTime() < now.getTime();
}

function hasScheduleConflict(bookings: Booking[], form: BookingFormState, roomId: string) {
  return bookings.find(
    (booking) =>
      booking.roomId === roomId &&
      booking.date === form.date &&
      form.startTime < booking.endTime &&
      form.endTime > booking.startTime
  );
}

export default function BookingForm({ roomId, roomName }: BookingFormProps) {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successMessage, setSuccessMessage] = useState("");

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);

  function updateField(field: keyof BookingFormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setSuccessMessage("");
  }

  function validate() {
    const nextErrors: Record<string, string> = {};
    const now = new Date();
    const selectedDate = form.date ? new Date(`${form.date}T00:00:00`) : null;

    if (!form.date) nextErrors.date = "Tanggal wajib diisi.";
    if (!form.startTime) nextErrors.startTime = "Jam mulai wajib diisi.";
    if (!form.endTime) nextErrors.endTime = "Jam selesai wajib diisi.";
    if (form.startTime && form.endTime && toMinutes(form.endTime) - toMinutes(form.startTime) < 30) {
      nextErrors.endTime = "Durasi minimal booking adalah 30 menit.";
    }
    if (form.startTime && form.endTime && form.startTime >= form.endTime) {
      nextErrors.endTime = "Jam selesai harus setelah jam mulai.";
    }
    if (selectedDate && selectedDate < new Date(now.toDateString())) {
      nextErrors.date = "Tidak boleh booking di masa lalu.";
    }
    if (form.date && form.startTime && form.endTime) {
      const bookingStart = new Date(`${form.date}T${form.startTime}:00`);
      if (bookingStart < now) {
        nextErrors.startTime = "Tidak boleh booking di masa lalu.";
      }
    }
    if (!form.bookerName.trim()) nextErrors.bookerName = "Nama pemesan wajib diisi.";
    if (!form.purpose.trim()) nextErrors.purpose = "Keperluan wajib diisi.";
    if (form.date && form.startTime && form.endTime) {
      const roomOpen = toMinutes("08:00");
      const roomClose = toMinutes("18:00");
      const startMinutes = toMinutes(form.startTime);
      const endMinutes = toMinutes(form.endTime);
      if (startMinutes < roomOpen || endMinutes > roomClose) {
        nextErrors.startTime = "Jam operasional ruang adalah 08:00-18:00.";
      }
    }

    if (form.date && form.startTime && form.endTime && form.startTime < form.endTime) {
      const conflict = hasScheduleConflict(loadBookings(), form, roomId);
      if (conflict) {
        nextErrors.startTime = `Bentrok dengan booking ${conflict.bookerName} (${conflict.startTime} - ${conflict.endTime}).`;
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccessMessage("");

    if (!validate()) return;

    const bookings = loadBookings();
    const newBooking: Booking = {
      id: `${roomId}-${Date.now()}`,
      roomId,
      roomName,
      date: form.date,
      startTime: form.startTime,
      endTime: form.endTime,
      bookerName: form.bookerName.trim(),
      purpose: form.purpose.trim(),
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem("bookings", JSON.stringify([...bookings, newBooking]));
    setForm(initialForm);
    setSuccessMessage("Booking berhasil dibuat. Kamu bisa melihatnya di halaman Booking Saya.");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {successMessage && (
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {successMessage}
        </div>
      )}

      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
          Tanggal
        </label>
        <input
          id="date"
          type="date"
          min={today}
          value={form.date}
          onChange={(event) => updateField("date", event.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
        />
        {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="startTime" className="block text-sm font-medium text-gray-700 mb-1">
            Jam Mulai
          </label>
          <input
            id="startTime"
            type="time"
            value={form.startTime}
            onChange={(event) => updateField("startTime", event.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
          />
          {errors.startTime && <p className="mt-1 text-xs text-red-500">{errors.startTime}</p>}
        </div>

        <div>
          <label htmlFor="endTime" className="block text-sm font-medium text-gray-700 mb-1">
            Jam Selesai
          </label>
          <input
            id="endTime"
            type="time"
            value={form.endTime}
            onChange={(event) => updateField("endTime", event.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900"
          />
          {errors.endTime && <p className="mt-1 text-xs text-red-500">{errors.endTime}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="bookerName" className="block text-sm font-medium text-gray-700 mb-1">
          Nama Pemesan
        </label>
        <input
          id="bookerName"
          type="text"
          value={form.bookerName}
          onChange={(event) => updateField("bookerName", event.target.value)}
          placeholder="Masukkan nama pemesan"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900 placeholder-gray-400"
        />
        {errors.bookerName && <p className="mt-1 text-xs text-red-500">{errors.bookerName}</p>}
      </div>

      <div>
        <label htmlFor="purpose" className="block text-sm font-medium text-gray-700 mb-1">
          Keperluan
        </label>
        <textarea
          id="purpose"
          value={form.purpose}
          onChange={(event) => updateField("purpose", event.target.value)}
          placeholder="Contoh: Weekly sync, presentasi klien, brainstorming"
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900 placeholder-gray-400 resize-none"
        />
        {errors.purpose && <p className="mt-1 text-xs text-red-500">{errors.purpose}</p>}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 px-5 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Buat Booking
        </button>
        <button
          type="button"
          onClick={() => router.push("/bookings")}
          className="flex-1 px-5 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
        >
          Lihat Booking Saya
        </button>
      </div>
    </form>
  );
}
