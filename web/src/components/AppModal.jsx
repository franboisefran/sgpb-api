import { ExternalLink, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export function AppModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
    SITE_CONFIG.appDownloadUrl
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-modal-title"
    >
      <div
        className="relative w-full max-w-sm rounded-3xl border border-amber-200 bg-[#FFF9F0] p-7 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar modal"
          className="absolute top-4 right-4 rounded-full p-2 text-[#624C40] transition hover:bg-amber-100 hover:text-[#242424]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-200/80 bg-[#FFF5E1] p-2 shadow-xs">
          <img
            src="/images/paelito-mascot.png"
            alt="Mascote Paelito"
            className="h-full w-full object-contain"
          />
        </div>

        <h3 id="app-modal-title" className="text-2xl font-extrabold text-[#242424]">
          Baixe o App Paelito
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#624C40]">
          Aponte a câmera do seu celular Android para o QR Code abaixo e faça seu pedido com Pix e QR Code de retirada
        </p>

        <div className="my-5 inline-flex rounded-2xl border border-amber-200 bg-white p-3 shadow-sm">
          <img
            src={qrCodeUrl}
            alt="QR Code para baixar o aplicativo Paelito"
            width={200}
            height={200}
            className="rounded-lg"
          />
        </div>

        <a
          href={SITE_CONFIG.appDownloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D83B2D] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#BD3025]"
        >
          <span>Abrir link do APK</span>
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
