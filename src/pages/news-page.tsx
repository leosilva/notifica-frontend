import Autoplay from 'embla-carousel-autoplay';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { AdminCard, StudentCard } from '../modules/components/carousel-card';

interface News {
  id: number;
  titulo: string;
  corpo: string;
  gradiente?: string | null;
  imagem?: string | null;
  fonte?: string | null;
  autor?: {
    atualizado_em: Date;
    role: any;
    nome?: string;
  } | null;
  tipo?: string;
  atualizado_em: Date;
  url?: string;
}

export function NewsPage() {
  const [news, setNews] = useState<News[]>([]);
  const [api, setApi] = useState<CarouselApi>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [bgStyle, setBgStyle] = useState(
    'linear-gradient(to bottom right, #3b82f6, #1d4ed8)',
  );

  const autoplay = useRef(
    Autoplay({
      delay: 15000,
      stopOnInteraction: false,
    }),
  );

  const fetchNews = useCallback(async () => {
    try {
      const response = await fetch(`/api/carrossel`);
      if (!response.ok) return;

      const data: News[] = await response.json();

      setNews((prevNews) => {
        if (JSON.stringify(prevNews) === JSON.stringify(data)) {
          return prevNews;
        }
        return data;
      });

      if (data.length > 0 && !api) {
        const first = data[0];
        if (first.imagem) {
          setBgStyle(`url(${first.imagem}) center/cover no-repeat`);
        } else if (first.gradiente) {
          setBgStyle(first.gradiente);
        }
      }
    } catch (error) {
      console.error(error);
    }
  }, [api]);

  useEffect(() => {
    fetchNews();
    const interval = setInterval(fetchNews, 30000);
    return () => clearInterval(interval);
  }, [fetchNews]);

  useEffect(() => {
    if (!api || news.length === 0) return;

    autoplay.current.reset();

    const handleSelect = () => {
      const index = api.selectedScrollSnap();
      setCurrentIndex(index);
      const currentCard = news[index];

      if (currentCard) {
        if (currentCard.imagem) {
          setBgStyle(`url(${currentCard.imagem}) center/cover no-repeat`);
        } else if (currentCard.gradiente) {
          setBgStyle(currentCard.gradiente);
        }
      }

      if (index === news.length - 1) {
        fetchNews();
      }
    };

    handleSelect();
    api.on('select', handleSelect);

    return () => {
      api.off('select', handleSelect);
    };
  }, [api, news, fetchNews]);

  const currentUrl = news[currentIndex]?.url;
  const hasValidUrl = currentUrl && currentUrl.trim() !== '';

  return (
    <div className="fixed inset-0 w-screen h-screen flex justify-center items-center z-0 overflow-hidden px-4 sm:px-6 lg:px-8 bg-slate-400">
      <div
        className="absolute inset-0 w-full h-full transition-all duration-700 ease-in-out opacity-60 blur-sm scale-105 pointer-events-none"
        style={{ background: bgStyle || '#000000' }}
      />

      <div className="w-full max-w-[90vw] sm:max-w-[80vw] lg:max-w-[60vw] mx-auto relative z-10 flex justify-center items-center">
        {!!news.length && (
          <Carousel
            setApi={setApi}
            plugins={[autoplay.current]}
            opts={{ loop: true, watchDrag: true }}
            className="w-full"
          >
            <CarouselContent className="-ml-0 flex items-center">
              {news.map((item, index) => (
                <CarouselItem
                  key={item.id || index}
                  className="pl-0 flex justify-center items-center w-full "
                >
                  {item.tipo === 'noticia' ? (
                    <AdminCard
                      title={item.titulo}
                      resume={item.corpo}
                      avatar={item.imagem ?? ''}
                      author={item.autor?.nome ?? ''}
                      fonte={item.fonte ?? ''}
                    />
                  ) : (
                    <StudentCard
                      author={item.autor?.nome}
                      avatar=""
                      resume={item.corpo}
                    />
                  )}
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        )}
      </div>

      {hasValidUrl && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 lg:bottom-8 lg:right-8 z-20 ring-4 ring-black/20 rounded-md">
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&color=000000&data=${encodeURIComponent(
              currentUrl,
            )}`}
            alt="QR Code para o link fornecido"
            className="w-24 h-24 sm:w-28 sm:h-28 lg:w-36 lg:h-36 rounded bg-white p-1.5 sm:p-2 shadow-lg"
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
}