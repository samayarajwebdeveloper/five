"use client";

import { useRouter } from 'next/navigation';

export default function BackButton() {
  const router = useRouter();

  return (
    <button 
      onClick={() => router.back()}
      className="mt-4 ml-10 px-4 py-2 bg-red-500 font-semibold text-white cursor-pointer rounded-xl hover:bg-red-700 transition"
    >
      ← Go Back
    </button>
  );
}
