import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquare } from 'lucide-react';

interface StudentCardTypes {
  resume: string;
  avatar: string;
  author: string;
}

export default function Carouselcard({
  resume,
  avatar,
  author,
}: StudentCardTypes) {
  return (
    <div className="w-full max-h-[82vh] overflow-hidden bg-gray-900/50 backdrop-blur-md rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-8 lg:p-10 shadow-2xl border border-white/15 flex flex-col items-center justify-between gap-4 sm:gap-6 md:gap-7">
      {/* Ícone */}
      <div className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-white/10 text-white shadow-inner shrink-0">
        <MessageSquare className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10" />
      </div>

      {/* Mensagem */}
      <div className="flex flex-col items-center justify-center text-center w-full my-auto">
        <p className="text-gray-100 text-base sm:text-xl md:text-2xl lg:text-3xl leading-relaxed max-w-2xl break-words line-clamp-6 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
          {resume}
        </p>
      </div>

      {/* Rodapé */}
      <div className="flex items-center justify-center gap-3 sm:gap-4 pt-3 sm:pt-4 border-t border-white/15 w-full text-gray-300 text-xs sm:text-sm md:text-base lg:text-lg shrink-0">
        <Avatar className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9">
          <AvatarImage src={avatar} alt={author} />
          <AvatarFallback className="bg-white/20 text-white">
            {author?.[0] || 'P'}
          </AvatarFallback>
        </Avatar>
        <span>Por: {author || 'Admin'}</span>
      </div>
    </div>
  );
}
