import { Phone, Mail } from "lucide-react";
import type { Contact } from "@/types/business";

export function ContactBand({ contacts }: { contacts: Contact[] }) {
  return (
    <div className="bg-[#f7f7f7] border border-[#eeeeee] border-t-2 border-t-black p-6 sm:p-9 lg:p-10">
      <div
        className={`grid gap-8 ${contacts.length > 1 ? "md:grid-cols-2" : "max-w-md"}`}
      >
        {contacts.map((c) => (
          <div key={c.email} className="min-w-0">
            <p className="text-[12px] font-bold tracking-[0.16em] uppercase text-brand mb-4">
              {c.role}
            </p>
            <div className="space-y-3">
              <a
                href={`tel:${c.tel.replace(/\s/g, "")}`}
                className="flex items-center gap-3 group"
              >
                <Phone className="size-4 text-brand shrink-0" />
                <span className="text-[15px] font-semibold text-black group-hover:text-brand transition-colors">
                  {c.tel}
                </span>
              </a>
              <a
                href={`mailto:${c.email}`}
                className="flex items-center gap-3 group min-w-0"
              >
                <Mail className="size-4 text-brand shrink-0" />
                <span className="text-[15px] text-[#555555] group-hover:text-brand transition-colors break-all">
                  {c.email}
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
