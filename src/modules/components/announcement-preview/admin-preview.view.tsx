import { MapPin } from 'lucide-react';
import { memo, useEffect, useMemo, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface Types {
  message: string;
  template: string;
  selectedSector: string;
  uploadedImage: File | null;
  opacity: number;
  title: string;
  url: string;
  card: boolean;
}

const Preview = memo(
  ({
    message,
    template,
    selectedSector,
    uploadedImage,
    title,
    opacity,
    url,
    card,
  }: Types) => {
    const Dates = useMemo(() => new Date().toLocaleDateString('pt-BR'), []);
    const [user, setUser] = useState<{ nome?: string } | null>(null);

    const imageUrl = useMemo(() => {
      if (!uploadedImage) return null;
      return URL.createObjectURL(uploadedImage);
    }, [uploadedImage]);

    useEffect(() => {
      return () => {
        if (imageUrl) {
          URL.revokeObjectURL(imageUrl);
        }
      };
    }, [imageUrl]);

    useEffect(() => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    }, []);

    const displayTitle = title === '' ? 'Comunicado Administrativo' : title;
    const displayMessage = message || 'Sua mensagem aparecerá aqui...';

    return (
      <Card className="transform-gpu bg-teal-50 dark:bg-emerald-950">
        <CardHeader>
          <CardTitle>Pré-visualização</CardTitle>
          <CardDescription>
            Veja como o comunicado administrativo ficará
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative flex items-center justify-center p-4 h-[22rem] rounded-lg overflow-hidden border bg-gray-100 dark:bg-gray-900">
            <div
              className="absolute inset-0 transition-opacity duration-75 z-0 pointer-events-none"
              style={{
                background: imageUrl
                  ? `url(${imageUrl}) center/cover no-repeat`
                  : template,
                opacity: imageUrl ? opacity / 100 : 0.7,
              }}
            />

            <div
              className="absolute inset-0 bg-black/20 z-0 pointer-events-none"
              style={{ opacity: opacity / 100 }}
            />

            {card ? (
              <div className="relative z-10 w-full max-w-lg rounded-xl shadow-xl p-6 bg-gray-900/20 backdrop-blur-sm">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <MapPin className="h-5 w-5 text-amber-50" />
                  <span className="font-semibold text-amber-50">
                    {'Comunicado'}
                  </span>
                </div>

                <h3 className="font-bold text-lg mb-3 text-gray-100 text-center">
                  {displayTitle}
                </h3>

                <p className="text-gray-300 mb-4 break-words text-center">
                  {displayMessage}
                </p>

                <div className="text-sm text-gray-400 border-t pt-3 text-center">
                  <div>Administração: {user?.nome}</div>
                  <div className="text-xs mt-1">{Dates}</div>
                </div>
              </div>
            ) : (
              <div className="relative z-10 w-full max-w-2xl px-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <MapPin className="h-5 w-5 text-amber-50 drop-shadow" />
                  <span className="font-semibold text-amber-50 drop-shadow">
                    {'Comunicado'}
                  </span>
                </div>

                <h3 className="font-bold text-xl mb-3 text-white drop-shadow">
                  {displayTitle}
                </h3>

                <p className="text-white/95 text-base mb-4 break-words drop-shadow">
                  {displayMessage}
                </p>

                <div className="text-sm text-white/85 drop-shadow">
                  <span>Administração: {user?.nome}</span>
                  <span className="mx-2">•</span>
                  <span>{Dates}</span>
                </div>
              </div>
            )}

            {url && (
              <div className="absolute bottom-6 right-10 z-20 ring-4 ring-black/20 rounded-sm">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&color=000000&data=${encodeURIComponent(
                    url,
                  )}`}
                  alt="QR Code para o link fornecido"
                  className="w-30 h-30 rounded bg-white p-1.5 shadow-md"
                  loading="lazy"
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  },
);

export default Preview;
