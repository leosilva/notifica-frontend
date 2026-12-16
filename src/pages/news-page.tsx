import { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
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
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [bgStyle, setBgStyle] = useState(
    'linear-gradient(to bottom right, #3b82f6, #1d4ed8)',
  );

  // Controla se a tela cheia foi aberta pelo clique na tela
  const enteredByScreenClickRef = useRef(false);
  const fullscreenButtonRef = useRef<HTMLButtonElement | null>(null);

  const enterFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Navegadores podem bloquear fullscreen automático sem gesto do usuário
    }
  }, []);

  const exitFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error('Erro ao sair da tela cheia:', error);
    }
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        enteredByScreenClickRef.current = false;
        await document.documentElement.requestFullscreen();
      } else {
        enteredByScreenClickRef.current = false;
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error('Erro ao alternar tela cheia:', error);
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);

      if (!active) {
        enteredByScreenClickRef.current = false;
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);

    // Tenta entrar assim que carrega
    enterFullscreen();

    // 1º clique na tela: entra em fullscreen | 2º clique na tela: sai do fullscreen
    const handleScreenPointerDown = async (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (fullscreenButtonRef.current && target && fullscreenButtonRef.current.contains(target)) {
        return;
      }

      if (!document.fullscreenElement) {
        try {
          await document.documentElement.requestFullscreen();
          enteredByScreenClickRef.current = true;
        } catch {
          // Ignora se bloqueado
        }
      } else if (enteredByScreenClickRef.current) {
        enteredByScreenClickRef.current = false;
        await exitFullscreen();
      }
    };

    window.addEventListener('pointerdown', handleScreenPointerDown);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      window.removeEventListener('pointerdown', handleScreenPointerDown);
    };
  }, [enterFullscreen, exitFullscreen]);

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

      {/* Botão de tela cheia */}
      <button
        ref={fullscreenButtonRef}
        type="button"
        onClick={toggleFullscreen}
        aria-label={isFullscreen ? 'Sair da tela cheia' : 'Abrir em tela cheia'}
        title={isFullscreen ? 'Sair da tela cheia' : 'Abrir em tela cheia'}
        className="fixed top-[3em] right-[3em] z-20 flex items-center gap-[0.8em] rounded-[1em] bg-black/50 px-[1.6em] py-[1.1em] text-[1.8em] font-medium text-white backdrop-blur-md transition hover:bg-black/70 active:scale-95"
      >
        {isFullscreen ? (
          <>
            <Minimize2 className="h-[1.2em] w-[1.2em]" />
            <span>Sair da tela cheia</span>
          </>
        ) : (
          <>
            <Maximize2 className="h-[1.2em] w-[1.2em]" />
            <span>Tela cheia</span>
          </>
        )}
      </button>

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
