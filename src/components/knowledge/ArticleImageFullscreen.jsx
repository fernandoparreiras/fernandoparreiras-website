import { useRef } from 'react';
import { Maximize2, X } from 'lucide-react';

export default function ArticleImageFullscreen({ src, alt }) {
  const dialog = useRef(null);
  const trigger = useRef(null);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="inline-flex min-h-11 items-center gap-2 bg-[#d8ff57] px-4 text-sm font-bold text-black hover:bg-[#d8ff57]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8ff57]"
      >
        <Maximize2 className="h-4 w-4" aria-hidden="true" />
        Abrir em tela cheia
      </button>
      <dialog
        ref={dialog}
        aria-label="Infográfico em tela cheia"
        onClose={() => trigger.current?.focus()}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 bg-[#080809] p-0 text-white backdrop:bg-black"
      >
        <div className="flex h-full min-h-0 flex-col">
          <div className="flex flex-wrap items-center justify-end gap-3 border-b border-white/20 px-4 py-2">
            <a href={src} target="_blank" rel="noopener noreferrer" className="px-2 py-3 font-bold text-white underline underline-offset-4">
              Tamanho original
            </a>
            <button type="button" onClick={() => dialog.current?.close()} className="inline-flex min-h-11 items-center gap-2 border border-white/40 px-4 font-bold hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d8ff57]">
              <X className="h-4 w-4" aria-hidden="true" />
              Fechar
            </button>
          </div>
          <img src={src} alt={alt} className="min-h-0 w-full flex-1 object-contain" />
        </div>
      </dialog>
    </>
  );
}
