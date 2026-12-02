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
    <div className="relative w-full h-auto rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 lg:p-16 bg-gradient-to-br from-white/15 via-white/5 to-transparent backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.18),inset_0_1px_1px_0_rgba(255,255,255,0.35)] transition-all duration-500 ease-out">
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-b from-white/10 via-transparent to-transparent" />

      <div className="relative z-10">
        <div className="inline-flex items-center justify-center w-full mb-5 sm:mb-7 lg:mb-9">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 shadow-sm">
            <MapPin className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-amber-200 mr-2 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]" />
            <span className="font-semibold text-amber-200 text-sm sm:text-lg lg:text-xl uppercase tracking-widest drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]">
              {author === '' ? 'NOTÍCIA' : 'AVISO'}
            </span>
          </div>
        </div>

        <h3 className="font-bold text-3xl sm:text-5xl lg:text-8xl xl:text-[3rem] leading-[1.15] tracking-tight mb-6 sm:mb-8 lg:mb-10 text-white text-center px-2 break-words drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
          {title === '' ? 'Comunicado Administrativo' : title}
        </h3>

        <p className="text-white/95 mb-10 sm:mb-14 lg:mb-15 break-words text-center text-lg sm:text-2xl lg:text-3xl leading-relaxed font-normal max-w-4xl mx-auto drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
          {resume}
        </p>

        <div className="h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-white/35 to-transparent mb-5 sm:mb-6" />

        {/* Rodapé */}
        <div className="text-white/90 text-base sm:text-xl lg:text-2xl text-center space-y-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
          <div className="font-medium">
            {fonte ? `Fonte: ${fonte}` : author ? `Administração: ${author}` : ''}
          </div>
          <div className="text-xs sm:text-sm lg:text-base text-white/75 tracking-wider">
            18/10/2026
          </div>
        </div>
      </div>
    </div>
  );
}