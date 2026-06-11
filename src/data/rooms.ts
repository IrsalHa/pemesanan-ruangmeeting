export interface Room {
  id: string;
  name: string;
  capacity: number;
  floor: string;
  facilities: string[];
  image: string;
  description: string;
}

export interface Booking {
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

export const rooms: Room[] = [
  {
    id: "ruang-1",
    name: "Ruang Garuda",
    capacity: 20,
    floor: "Lantai 2",
    facilities: ["Proyektor", "Whiteboard", "AC", "WiFi"],
    image: "/room-placeholder.svg",
    description: "Ruang meeting besar untuk rapat tim dan presentasi.",
  },
  {
    id: "ruang-2",
    name: "Ruang Nusantara",
    capacity: 10,
    floor: "Lantai 2",
    facilities: ["TV 55\"", "Whiteboard", "AC", "WiFi"],
    image: "/room-placeholder.svg",
    description: "Ruang meeting sedang untuk diskusi kecil.",
  },
  {
    id: "ruang-3",
    name: "Ruang Bromo",
    capacity: 8,
    floor: "Lantai 3",
    facilities: ["Proyektor", "AC", "WiFi"],
    image: "/room-placeholder.svg",
    description: "Ruang meeting kecil untuk one-on-one atau brainstorming.",
  },
  {
    id: "ruang-4",
    name: "Ruang Komodo",
    capacity: 30,
    floor: "Lantai 1",
    facilities: ["Proyektor", "Sound System", "Whiteboard", "AC", "WiFi", "Mic"],
    image: "/room-placeholder.svg",
    description: "Ruang meeting besar untuk seminar dan workshop.",
  },
  {
    id: "ruang-5",
    name: "Ruang Raja Ampat",
    capacity: 6,
    floor: "Lantai 3",
    facilities: ["TV 42\"", "AC", "WiFi"],
    image: "/room-placeholder.svg",
    description: "Ruang diskusi kecil dengan pemandangan kota.",
  },
  {
    id: "ruang-6",
    name: "Ruang Borobudur",
    capacity: 15,
    floor: "Lantai 1",
    facilities: ["Proyektor", "Whiteboard", "AC", "WiFi", "Video Conference"],
    image: "/room-placeholder.svg",
    description: "Ruang meeting premium untuk klien dan meeting penting.",
  },
];

// In-memory bookings (simulasi database)
export const bookings: Booking[] = [];
