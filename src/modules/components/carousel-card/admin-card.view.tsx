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
    <div className="w-full max-h-[82vh] flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-7 md:p-8 lg:p-10 bg-black/25 backdrop-blur-md border border-white/20">
      {/* Cabeçalho */}
      <div className="flex items-center justify-center mb-3 sm:mb-4 md:mb-5">
        <MapPin className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 text-amber-50 mx-1.5 sm:mx-2 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]" />
        <span className="font-semibold text-amber-50 text-base sm:text-xl md:text-2xl uppercase tracking-wide drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
          {author === '' ? 'NOTÍCIA' : 'AVISO'}
        </span>
      </div>

      <h3 className="font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-snug mb-3 sm:mb-4 md:mb-6 text-white text-center px-1 sm:px-2 break-words line-clamp-3 drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
        {title === '' ? 'Comunicado Administrativo' : title}
      </h3>

      {/* Resumo */}
      <p className="text-white/95 mb-5 sm:mb-6 md:mb-8 break-words text-center text-sm sm:text-base md:text-xl lg:text-2xl leading-relaxed line-clamp-5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
        {resume}
      </p>

      {/* Rodapé */}
      <div className="text-white/90 border-t border-white/30 text-xs sm:text-sm md:text-base lg:text-lg pt-3 sm:pt-4 text-center drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
        <div>
          {fonte ? `fonte: ${fonte}` : author ? `Administração: ${author}` : ''}
        </div>
        <div className="text-xs sm:text-sm p-1 text-white/80">
          18/10/2026
        </div>
      </div>
    </div>
  );
}
