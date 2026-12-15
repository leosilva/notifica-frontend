import { MapPin } from 'lucide-react';

interface AdmincardProps {
  title: string;
  resume: string;
  avatar: string;
  author: string;
  fonte: string;
  date?: string;
}

export default function AdminCard({
  title,
  resume,
  author,
  fonte,
  date,
}: AdmincardProps) {
  return (
    <div className="flex max-h-[92em] w-full flex-col justify-center gap-[3.2em] overflow-hidden rounded-[3em] border border-white/20 bg-black/35 px-[6.5em] py-[6em] shadow-2xl backdrop-blur-md">
      {/* Cabeçalho */}
      <div className="flex items-center justify-center gap-[0.4em] text-[2.9em] text-amber-50 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
        <MapPin className="h-[1.1em] w-[1.1em]" />
        <span className="font-semibold uppercase tracking-wide">
          {author === '' ? 'NOTÍCIA' : 'AVISO'}
        </span>
      </div>

      {/* Título */}
      <h3 className="line-clamp-3 text-balance break-words text-center text-[5.2em] font-bold leading-[1.15]  text-amber-400 sm:text-blue-600 md:text-red-700 lg:text-green-500 xl:text-purple-600 drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
        {/* {title === '' ? 'Comunicado Administrativo' : title} */}
        oi
      </h3>

      {/* Resumo */}
      <p className="line-clamp-5 break-words text-center text-[3.1em] leading-relaxed text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
        {resume}
      </p>

      {/* Rodapé */}
      <div className="border-t border-white/30 pt-[2.5em] text-center text-[3em] text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
        <div>
          {fonte ? `fonte: ${fonte}` : author ? `Administração: ${author}` : ''}
        </div>
        {date && <div className="text-[0.63em] text-white/80">{date}</div>}
      </div>
    </div>
  );
}
