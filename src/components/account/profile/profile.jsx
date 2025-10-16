"use client";
import { useState, useRef } from "react";
import { Pencil } from "lucide-react";
import ElevatedButton from "@/components/ui/elevated-button";


export default function ProfilePage() {
  const [avatar, setAvatar] = useState("https://i.pinimg.com/736x/43/0c/65/430c65921825de18b5c89836f6bea0d0.jpg");
  const [email, setEmail] = useState("whatupbeich@example.com");
  const [contact, setContact] = useState("+91 6969696969");
  const fileInputRef = useRef(null);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAvatar(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br bg-peach p-6">
      <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md space-y-6">
        {/* Avatar Section */}
        <div className="relative w-32 h-32 mx-auto">
          <img
            src={avatar}
            alt="User Avatar"
            className="w-32 h-32 rounded-full object-cover border-4 border-gray-200 shadow"
          />
          <button
            onClick={() => fileInputRef.current.click()}
            className="absolute bottom-2 right-2 bg-gray-400 p-2 rounded-full shadow text-white hover:bg-cta-hover transition"
          >
            <Pencil size={18} />
          </button>
          <input
            type="file"
            accept="image/*"
            capture="environment"
            ref={fileInputRef}
            onChange={handleAvatarChange}
            className="hidden"
          />
        </div>

        {/* User Info */}
        <div className="space-y-4 text-center">
          {/* Name - Not Editable */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800">John Doe</h2>
            <p className="text-sm text-gray-500">(Name cannot be changed)</p>
          </div>

          {/* Editable Email */}
          <div className="text-left">
            <label className="block text-gray-600 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black"
            />
          </div>

          {/* Editable Contact */}
          <div className="text-left">
            <label className="block text-gray-600 mb-1">Contact</label>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black"
            />
          </div>
        </div>

         <ElevatedButton buttonText={'Save changes'}/>

      </div>
    </div>
  );
}
