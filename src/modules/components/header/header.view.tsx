import { LogOut } from 'lucide-react';
import { memo, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { ModeToggle } from '@/components/mode-toggle';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { apiFetch } from '@/lib/api';

interface Type {
  frase: string;
  nome: string;
  foto: string;
}

const Header = memo(({ frase, nome, foto }: Type) => {
  const HandleLogout = async () => {
    try {
      await apiFetch('/auth/logout', { method: 'POST' });
    } catch (error) {
      console.error(error);
    }

    window.location.href = '/';
  };

  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <header
      className="relative z-10 backdrop-blur-xl border-b border-emerald-800/40 shadow-lg w-full"
      style={{ backgroundColor: '#022c22' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="h-12 w-12 ring-1 ring-emerald-500/30">
                <AvatarImage src={user?.foto || foto} />
                <AvatarFallback
                  className="font-bold text-white"
                  style={{
                    background: 'linear-gradient(135deg, #00b4a6, #008b7a)',
                  }}
                >
                  {nome ? nome.charAt(0).toUpperCase() : 'U'}
                </AvatarFallback>
              </Avatar>
              <div
                className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2"
                style={{ backgroundColor: '#10b981', borderColor: '#022c22' }}
              ></div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-emerald-400">
                Olá, {nome}
              </h1>
              <p className="text-sm text-emerald-100/70 font-medium">{frase}</p>
            </div>
          </div>

          <div className="flex flex-row gap-3 items-center">
            {/* Wrapper escuro para impedir que o botão interno do ModeToggle fique branco no Firefox */}
            <div className="[&_button]:!bg-[#064e3b] [&_button]:!text-emerald-50 [&_button]:!border-emerald-700/50 [&_button:hover]:!bg-[#047857]">
              <ModeToggle />
            </div>

            <button
              className="rounded-md ring-1 ring-emerald-500/40 hover:ring-2 transition-all duration-300 h-9 px-3 flex items-center justify-center gap-2 text-sm font-medium cursor-pointer"
              style={{
                backgroundColor: '#064e3b',
                color: '#ecfdf5',
              }}
              onClick={() => {
                toast('Desconectado com sucesso');
                HandleLogout();
              }}
              type="button"
            >
              <LogOut className="h-4 w-4" />
              Sair
            </button>
          </div>
        </div>
      </div>
    </header>
  );
});

export default Header;
