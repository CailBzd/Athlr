import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { CreateEventForm } from "@/components/events/CreateEventForm";

export const metadata: Metadata = { title: "Créer un événement" };

export default function CreateEventPage() {
  return (
    <div className="max-w-xl mx-auto">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--border)] px-4 py-3 flex items-center gap-3">
        <Link href="/events">
          <div className="p-1.5 rounded-full hover:bg-[var(--surface)] transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </div>
        </Link>
        <h1 className="text-lg font-bold">Créer un événement</h1>
      </div>

      <div className="p-4">
        <CreateEventForm />
      </div>
    </div>
  );
}
