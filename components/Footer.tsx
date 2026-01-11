import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-[#f5f2ee] text-neutral-800">
      <div className="mx-auto max-w-6xl px-4 py-10 border-t border-neutral-300">

        {/* Top area – 4 columns */}
        <div className="grid gap-10 md:grid-cols-4 text-right">

          {/* Column 1 – store name + short text */}
          <div className="space-y-3 md:border-l md:border-neutral-300 md:pl-6">
            <h3 className="text-lg font-semibold">Shoes Online</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              חנות נעליים אונליין עם מבחר איכותי לגברים ולנשים.
              מותגים מובילים, מחירים נוחים ומשלוחים מהירים לכל הארץ.
            </p>
          </div>

          {/* Column 2 – social icons */}
          <div className="space-y-4 md:border-l md:border-neutral-300 md:pl-6">
            <h4 className="text-sm font-semibold tracking-wide">עקבו אחרינו</h4>
            <p className="text-sm text-neutral-600">
              הצטרפו אלינו ברשתות החברתיות לקבלת עדכונים ומבצעים.
            </p>
            <div className="flex justify-start gap-3 md:justify-end">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-400 text-sm hover:bg-neutral-800 hover:text-white hover:border-neutral-800 transition"
              >
                IG
              </a>
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-400 text-sm hover:bg-neutral-800 hover:text-white hover:border-neutral-800 transition"
              >
                FB
              </a>
              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-400 text-sm hover:bg-neutral-800 hover:text-white hover:border-neutral-800 transition"
              >
                TT
              </a>
            </div>
          </div>

          {/* Column 3 – service / policies */}
          <div className="space-y-2 text-sm md:border-l md:border-neutral-300 md:pl-6">
            <h4 className="mb-2 text-sm font-semibold tracking-wide">
              שירות ותקנון
            </h4>
            <Link href="/shipping" className="block hover:underline">
              מדיניות משלוחים
            </Link>
            <Link href="/returns" className="block hover:underline">
              מדיניות החזרות
            </Link>
            <Link href="/faq" className="block hover:underline">
              שאלות נפוצות
            </Link>
            <Link href="/terms" className="block hover:underline">
              תנאי שימוש
            </Link>
          </div>

          {/* Column 4 – contact details */}
          <div className="space-y-2 text-sm">
            <h4 className="mb-2 text-sm font-semibold tracking-wide">
              יצירת קשר
            </h4>
            <p className="text-sm text-neutral-700">
              טלפון: <span dir="ltr">03-5551234</span>
            </p>
            <p className="text-sm text-neutral-700">
              מייל:{" "}
              <a href="mailto:info@shoesonline.co.il" className="hover:underline">
                info@shoesonline.co.il
              </a>
            </p>
            <p className="text-sm text-neutral-700">
              שעות פעילות: א׳–ה׳ 10:00–18:00
            </p>
            <p className="text-sm text-neutral-700">
              כתובת: תל אביב, ישראל
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-neutral-300 pt-4 text-center text-xs text-neutral-500">
          © 2025 Shoes Online — כל הזכויות שמורות.
        </div>
      </div>
    </footer>
  );
}

