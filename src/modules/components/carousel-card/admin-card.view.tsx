import { MapPin } from 'lucide-react';

interface AdmincardProps {
  title: string;
  resume: string;
  avatar: string;
  author: string;
  fonte: string;
  date?: string;
}

export function AdminCard({ title, resume, author, fonte, date }: AdmincardProps) {
  return (
    <div className="flex max-h-[80vh] w-full flex-col justify-center gap-[2.5vh] overflow-hidden rounded-3xl border border-white/20 bg-black/35 px-[3.5vw] py-[4vh] shadow-2xl backdrop-blur-md">
      {/* Cabeçalho */}
      <div className="flex items-center justify-center gap-[0.6vw]">
        <MapPin className="h-[2.6vh] w-[2.6vh] min-h-4 min-w-4 text-amber-50 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]" />
        <span className="text-[clamp(14px,2.2vh,30px)] font-semibold uppercase tracking-widest text-amber-50 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
          {author === '' ? 'NOTÍCIA' : 'AVISO'}
        </span>
      </div>

      {/* Título */}
      <h3 className="line-clamp-3 text-balance break-words px-1 text-center text-[clamp(24px,5vh,68px)] font-bold leading-[1.15] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
        {title === '' ? 'Comunicado Administrativo' : title}
      </h3>

      {/* Resumo */}
      <p className="line-clamp-5 break-words text-center text-[clamp(16px,3vh,40px)] leading-snug text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
        {resume}
      </p>

      {/* Rodapé */}
      <div className="mt-[0.5vh] border-t border-white/30 pt-[1.8vh] text-center text-[clamp(12px,2vh,26px)] text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
        <div>
          {fonte ? `Fonte: ${fonte}` : author ? `Administração: ${author}` : ''}
        </div>
        {date && <div className="text-white/75">{date}</div>}
      </div>
    </div>
  );
}