import { MapPin } from 'lucide-react';

interface AdmincardProps {
  title: string;
  resume: string;
  avatar: string;
  author: string;
  fonte: string;
}

export default function Carouselcard({
  title,
  resume,
  author,
  fonte,
}: AdmincardProps) {
  return (
    <div className="w-full max-h-[75vh] flex flex-col justify-center gap-2 sm:gap-2.5 overflow-hidden rounded-2xl shadow-xl p-3.5 sm:p-4 md:p-5 bg-black/30 backdrop-blur-md border border-white/20">
      {/* Cabeçalho */}
      <div className="flex items-center justify-center">
        <MapPin className="h-4 w-4 sm:h-4 sm:w-4 text-amber-50 mr-1 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]" />
        <span className="font-semibold text-amber-50 text-xs sm:text-sm uppercase tracking-wide drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
          {author === '' ? 'NOTÍCIA' : 'AVISO'}
        </span>
      </div>

      {/* Título */}
      <h3 className="font-bold text-base sm:text-lg md:text-xl leading-tight text-white text-center px-1 break-words line-clamp-3 drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
        {title === '' ? 'Comunicado Administrativo' : title}
      </h3>

      {/* Resumo */}
      <p className="text-white/95 break-words text-center text-xs sm:text-sm md:text-base leading-snug line-clamp-5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
        {resume}
      </p>

      {/* Rodapé */}
      <div className="text-white/90 border-t border-white/30 text-[11px] sm:text-xs pt-2 mt-1 text-center drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
        <div>
          {fonte ? `fonte: ${fonte}` : author ? `Administração: ${author}` : ''}
        </div>
        <div className="text-[10px] sm:text-[11px] text-white/80">
          18/10/2026
        </div>
      </div>
    </div>
  );
}
