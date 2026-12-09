import { useCallback, useEffect, useState } from 'react';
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
  opacidade?: number;
  card?: boolean;
}

export function NewsPage() {
  const [news, setNews] = useState<News[]>([]);
  const [api, setApi] = useState<CarouselApi>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [bgStyle, setBgStyle] = useState(
    'linear-gradient(to bottom right, #3b82f6, #1d4ed8)',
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
      console.log(data);
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    fetchNews();
    const interval = setInterval(fetchNews, 60000);
    return () => clearInterval(interval);
  }, [fetchNews]);

  useEffect(() => {
    if (!api || news.length <= 1) return;

    const slideTimer = setInterval(() => {
      api.scrollNext();
    }, 15000);

    return () => clearInterval(slideTimer);
  }, [api, news.length]);

  useEffect(() => {
    if (!api || news.length === 0) return;

    const handleSelect = () => {
      const index = api.selectedScrollSnap();
      setCurrentIndex(index);
      const currentCard = news[index];

      if (currentCard) {
        if (currentCard.imagem) {
          setBgStyle(`url(${currentCard.imagem}) center/cover no-repeat`);
        } else if (currentCard.gradiente) {
          setBgStyle(currentCard.gradiente);
        } else {
          setBgStyle('linear-gradient(to bottom right, #3b82f6, #1d4ed8)');
        }
      }
    };

    handleSelect();
    api.on('select', handleSelect);

    return () => {
      api.off('select', handleSelect);
    };
  }, [api, news]);

  const currentItem = news[currentIndex];
  const isCardEnabled = currentItem?.card ?? true;
  const currentOpacity =
    typeof currentItem?.opacidade === 'number'
      ? currentItem.opacidade / 100
      : 0.6;
  const currentUrl = currentItem?.url;
  const hasValidUrl = isCardEnabled && currentUrl && currentUrl.trim() !== '';

  return (
    <div className="fixed inset-0 w-screen h-screen flex justify-center items-center z-0 overflow-hidden px-4 sm:px-6 md:px-8 lg:px-12 bg-slate-400">
      <div
        className="absolute inset-0 w-full h-full transition-all duration-700 ease-in-out blur-sm scale-105 pointer-events-none"
        style={{
          background: bgStyle || '#000000',
          opacity: currentOpacity,
        }}
      />

      <div className="w-full max-w-[90vw] sm:max-w-[82vw] md:max-w-[720px] lg:max-w-[860px] xl:max-w-[960px] max-h-[82vh] mx-auto relative z-10 flex justify-center items-center">
        {!!news.length && (
          <Carousel
            setApi={setApi}
            opts={{ loop: true, watchDrag: true }}
            className="w-full flex items-center justify-center"
          >
            <CarouselContent className="-ml-0 flex items-center">
              {news.map((item, index) => {
                const itemCardEnabled = item.card ?? true;

                return (
                  <CarouselItem
                    key={item.id || index}
                    className="pl-0 flex justify-center items-center w-full max-h-[82vh]"
                  >
                    {itemCardEnabled &&
                      (item.tipo === 'noticia' ? (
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
                      ))}
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </Carousel>
        )}
      </div>


      {hasValidUrl && (
        <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 md:bottom-6 md:right-6 lg:bottom-8 lg:right-8 z-20 ring-4 ring-black/20 rounded-md">
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&color=000000&data=${encodeURIComponent(
              currentUrl,
            )}`}
            alt="QR Code para o link fornecido"
            className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 rounded bg-white p-1.5 md:p-2 shadow-lg"
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
}
