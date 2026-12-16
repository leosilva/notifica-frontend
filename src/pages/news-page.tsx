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

  const requestFull = useCallback(async () => {
    const docEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };

    try {
      if (docEl.requestFullscreen) {
        await docEl.requestFullscreen();
      } else if (docEl.webkitRequestFullscreen) {
        await docEl.webkitRequestFullscreen();
      }
    } catch {
      // Navegadores podem bloquear fullscreen automático sem gesto do usuário
    }
  }, []);

  const exitFull = useCallback(async () => {
    const doc = document as Document & {
      webkitExitFullscreen?: () => Promise<void> | void;
    };

    try {
      if (doc.exitFullscreen) {
        await doc.exitFullscreen();
      } else if (doc.webkitExitFullscreen) {
        await doc.webkitExitFullscreen();
      }
    } catch (error) {
      console.error('Erro ao sair da tela cheia:', error);
    }
  }, []);

  useEffect(() => {
    requestFull();

    let lastToggleAt = 0;

    const handleToggleFullscreen = () => {
      const now = Date.now();
      if (now - lastToggleAt < 500) return;
      lastToggleAt = now;

      const doc = document as Document & {
        webkitFullscreenElement?: Element | null;
      };
      const isCurrentlyFullscreen = Boolean(
        doc.fullscreenElement || doc.webkitFullscreenElement,
      );

      if (!isCurrentlyFullscreen) {
        requestFull();
      } else {
        exitFull();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'f') {
        handleToggleFullscreen();
      }
    };

    // capture: true garante que o evento rode antes do Carousel bloquear
    window.addEventListener('pointerup', handleToggleFullscreen, true);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('pointerup', handleToggleFullscreen, true);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [requestFull, exitFull]);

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
    <div
      className="fixed inset-0 z-0 flex items-center justify-center overflow-hidden bg-slate-400"
      style={{ fontSize: 'min(1vh, 0.5625vw)' }}
    >
      <div
        className="pointer-events-none absolute inset-0 h-full w-full scale-105 blur-sm transition-all duration-700 ease-in-out"
        style={{
          background: bgStyle || '#000000',
          opacity: currentOpacity,
        }}
      />

      {/* Área do card */}
      <div className="relative z-10 w-[60vw]">
        {!!news.length && (
          <Carousel
            setApi={setApi}
            opts={{ loop: true, watchDrag: true }}
            className="w-full"
          >
            <CarouselContent className="-ml-0 flex items-center">
              {news.map((item, index) => {
                const itemCardEnabled = item.card ?? true;

                return (
                  <CarouselItem
                    key={item.id || index}
                    className="flex w-full items-center justify-center pl-0"
                  >
                    {itemCardEnabled &&
                      (item.tipo === 'noticia' ? (
                        <AdminCard
                          title={item.titulo}
                          resume={item.corpo}
                          avatar={item.imagem ?? ''}
                          author={item.autor?.nome ?? ''}
                          fonte={item.fonte ?? ''}
                          date={new Date(item.atualizado_em).toLocaleDateString(
                            'pt-BR',
                          )}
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

      {/* QR code */}
      {hasValidUrl && (
        <div className="fixed bottom-[3em] right-[3em] z-20 rounded-[1.2em] bg-white p-[0.8em] shadow-2xl">
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&color=000000&data=${encodeURIComponent(
              currentUrl,
            )}`}
            alt="QR Code para o link fornecido"
            className="h-[15em] w-[15em]"
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
}
