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
    <div className="w-full h-auto rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-10 lg:p-16 bg-zinc-950/90 backdrop-blur-md border border-white/15">
      <div className="flex items-center justify-center mb-4 sm:mb-6 lg:mb-8">
        <MapPin className="h-5 w-5 sm:h-6 sm:w-6 lg:h-8 lg:w-8 text-amber-300 mx-1.5 sm:mx-2" />
        <span className="font-semibold text-amber-300 text-lg sm:text-2xl lg:text-3xl uppercase tracking-wide">
          {author === '' ? 'NOTÍCIA' : 'AVISO'}
        </span>
      </div>

      <h3 className="font-bold text-3xl sm:text-5xl lg:text-8xl xl:text-[3rem] leading-tight mb-6 sm:mb-8 lg:mb-10 text-white text-center p-1 sm:p-2 break-words drop-shadow-sm">
        {title === '' ? 'Comunicado Administrativo' : title}
      </h3>

      <p className="text-zinc-200 mb-10 sm:mb-14 lg:mb-15 break-words text-center text-lg sm:text-2xl lg:text-3xl leading-relaxed">
        {resume}
      </p>

      <div className="text-zinc-300 border-t border-white/20 text-base sm:text-xl lg:text-3xl pt-4 sm:pt-5 text-center">
        <div>
          {fonte ? `Fonte: ${fonte}` : author ? `Administração: ${author}` : ''}
        </div>
        <div className="text-xs sm:text-sm lg:text-lg p-1.5 sm:p-2 text-zinc-400">
          18/10/2026
        </div>
      </div>
    </div>
  );
}