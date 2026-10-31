import { useEffect, useMemo, useState } from "react";

const WHATSAPP_NUMBER = "2348141152204";
const CLAIM_MESSAGE =
  "Hello Magnificent Shot, I am claiming my full-session school fees payment prize.";

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  );
}

export default function PrizeClaim() {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const prizeUrl = useMemo(() => `${window.location.origin}/prize`, []);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    CLAIM_MESSAGE,
  )}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
    prizeUrl,
  )}`;

  useEffect(() => {
    if (!isModalOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  return (
    <main className="min-h-screen bg-gray-950 px-6 pb-20 pt-32 text-white">
      <section className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-1.5 text-sm font-medium text-green-400">
          <span className="h-2 w-2 rounded-full bg-green-400" />
          Prize claim portal
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          Congratulations from{" "}
          <span className="text-green-400">Magnificent Shot</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-gray-400">
          Scan the QR code to open this prize notification, or use the button
          below to claim your prize directly on WhatsApp.
        </p>

        <div className="mx-auto mt-10 w-fit rounded-3xl bg-white p-4 shadow-2xl shadow-green-500/10">
          <img
            src={qrUrl}
            alt="QR code for the Magnificent Shot prize claim page"
            width="240"
            height="240"
          />
        </div>
        <p className="mt-4 text-sm text-gray-500">Scan to open the prize notification</p>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="mt-8 rounded-xl border border-green-500 px-6 py-3 font-semibold text-green-400 transition hover:-translate-y-0.5 hover:bg-green-500 hover:text-gray-950"
        >
          View prize notification
        </button>
      </section>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-950/85 px-5 py-8 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsModalOpen(false);
            }
          }}
        >
          <section
            aria-labelledby="prize-title"
            aria-modal="true"
            className="relative w-full max-w-md rounded-3xl border border-green-500/30 bg-gray-900 p-7 text-center shadow-2xl shadow-green-500/20 sm:p-9"
            role="dialog"
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close prize notification"
              className="absolute right-4 top-4 rounded-lg p-2 text-gray-400 transition hover:bg-gray-800 hover:text-white"
            >
              <CloseIcon />
            </button>

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500/15 text-3xl">
              🎉
            </div>
            <h2 id="prize-title" className="mt-5 text-2xl font-bold text-white">
              Congratulations!
            </h2>
            <p className="mt-4 text-base leading-7 text-gray-300">
              You have successfully won a full-session school fees payment.
            </p>
            <p className="mt-2 font-semibold text-green-400">Courtesy of Magnificent Shot</p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-500 px-5 py-3.5 font-bold text-gray-950 transition hover:-translate-y-0.5 hover:bg-green-400"
            >
              <WhatsAppIcon />
              Kindly claim your prize here
            </a>
            <p className="mt-3 text-xs leading-5 text-gray-500">
              This opens WhatsApp with a ready-to-send claim message.
            </p>
          </section>
        </div>
      )}
    </main>
  );
}
