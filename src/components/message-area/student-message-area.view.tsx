import { MessageSquare, PaletteIcon, Send, User } from 'lucide-react';
import { memo, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { apiFetch } from '@/lib/api';
import { Button } from '../ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

const TEMPLATES = [
  {
    id: 'SUAP',
    label: 'SUAP OFICIAL',
    color: 'linear-gradient(135deg, rgb(0, 180, 166), rgb(0, 139, 122))',
  },
  {
    id: 'Oceano',
    label: 'Azul Oceano',
    color: 'linear-gradient(135deg, rgb(59, 130, 246), rgb(29, 78, 216))',
  },
  {
    id: 'Floresta',
    label: 'Verde Floresta',
    color: 'linear-gradient(135deg, rgb(34, 197, 94), rgb(21, 128, 61))',
  },
  {
    id: 'Laranja',
    label: 'Laranja Pôr do Sol',
    color: 'linear-gradient(135deg, rgb(251, 146, 60), rgb(239, 68, 68))',
  },
  {
    id: 'Roxa',
    label: 'Galáxia Roxa',
    color: 'linear-gradient(135deg, rgb(168, 85, 247), rgb(124, 58, 237))',
  },
  {
    id: 'Rosa',
    label: 'Rosa Suave',
    color: 'linear-gradient(135deg, rgb(244, 114, 182), rgb(244, 63, 94))',
  },
  {
    id: 'Dourado',
    label: 'Dourado',
    color: 'linear-gradient(135deg, rgb(250, 204, 21), rgb(249, 115, 22))',
  },
  {
    id: 'Midnight',
    label: 'Azul Meia-Noite',
    color: 'linear-gradient(135deg, rgb(51, 65, 85), rgb(15, 23, 42))',
  },
];

interface Types {
  message: string;
  setMessage: (value: string) => void;
  template: string;
  setTemplate: (value: string) => void;
}

const StudentMessageArea = memo(
  ({ message, setMessage, template, setTemplate }: Types) => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fetchPublished = async () => {
      const formData = new FormData();
      formData.append('titulo', 'Comunicado de Estudante');
      formData.append('corpo', message);
      formData.append('gradiente', template);
      formData.append('visibilidade', 'publicada');

      try {
        const response = await apiFetch('/postagens', {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => null);
          console.error('Detalhes do erro do backend:', errorData);

          throw new Error(
            errorData?.detail ||
              errorData?.message ||
              'Erro ao enviar comunicado',
          );
        }

        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    };

    const handleSendMessage = async () => {
      if (message.length === 0) {
        toast.error('Escreva algo antes de enviar');
        return;
      }

      setIsSubmitting(true);
      const toastId = toast.loading('Publicando comunicado...');

      try {
        const success = await fetchPublished();

        if (success) {
          toast.success('Mensagem enviada com sucesso', { id: toastId });
          setMessage('');
        } else {
          toast.error(
            'Não foi possível enviar o comunicado. Tente novamente.',
            {
              id: toastId,
            },
          );
        }
      } finally {
        setIsSubmitting(false);
      }
    };

    const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const value = e.target.value;
      if (value.length <= 80) {
        setMessage(value);
      }
    };

    const Templates = useMemo(() => {
      return TEMPLATES.map((info) => {
        const isSelected = template === info.color;

        return (
          <button
            type="button"
            key={info.id}
            onClick={() => {
              setTemplate(info.color);
            }}
            className={`relative flex w-full h-16 rounded-xl transition-all duration-100 hover:scale-[1.02] group border-2 outline-none cursor-pointer ${
              isSelected
                ? 'border-emerald-500 shadow-md ring-2 ring-emerald-500/20'
                : 'border-transparent hover:border-emerald-500/30'
            }`}
            style={{ background: info.color }}
          >
            <div className="absolute inset-0 bg-black/20 rounded-xl flex items-center justify-center">
              <span className="text-white font-semibold text-xs text-center px-1 group-hover:scale-110 transition-transform duration-300">
                {info.label}
              </span>
            </div>
          </button>
        );
      });
    }, [template, setTemplate]);

    return (
      <Card className="xl:col-span-2 bg-card text-card-foreground border border-border shadow-sm transform-gpu">
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center gap-3 text-xl place-content-between">
            <div className="flex flex-row items-center gap-4">
              <div
                className="p-2 rounded-lg"
                style={{
                  background: 'linear-gradient(135deg, #00b4a6, #008b7a)',
                }}
              >
                <MessageSquare className="h-5 w-5 text-white" />
              </div>
              Criar Comunicado
            </div>

 <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="outline-none border-none ring-2 ring-emerald-500/50 bg-emerald-500 dark:bg-black/40 dark:ring-emerald-600 rounded-full hover:transition-all hover:scale-110 duration-300 hover:ring-4 p-2 cursor-pointer flex items-center justify-center"
                >
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <PaletteIcon className="w-5 h-5 text-emerald-50" />
                    </TooltipTrigger>
                    <TooltipContent side="top">
                      <p className="text-[0.6rem] w-15 font-medium">
                        escolha o seu template
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuPortal>
                <DropdownMenuContent className="w-xl bg-popover text-popover-foreground border-border">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="p-1.5 text-sm font-bold text-center opacity-70">
                      Escolha o template para a sua mensagem:
                    </DropdownMenuLabel>
                    <DropdownMenuRadioGroup
                      value={template}
                      onValueChange={setTemplate}
                      className="grid grid-cols-2 gap-1.5"
                    >
                      {Templates}
                    </DropdownMenuRadioGroup>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenuPortal>
            </DropdownMenu>
          </CardTitle>
          <CardDescription className="text-base text-muted-foreground">
            Compartilhe sua mensagem com a comunidade acadêmica
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label
              htmlFor="message"
              className="text-sm font-semibold flex items-center gap-2"
            >
              <User className="h-4 w-4" />
              Sua Mensagem
            </Label>
            <Textarea
              id="message"
              value={message}
              placeholder="Digite sua mensagem aqui... Seja criativo e inspire outros estudantes!"
              className="min-h-35 resize-none border-2 border-border bg-background text-foreground focus:border-primary transition-colors duration-300 rounded-xl text-base"
              maxLength={80}
              onChange={handleMessageChange}
            />
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground font-medium">
                Caracteres restantes:
              </span>
              <span
                className={`font-bold ${
                  message.length < 50
                    ? 'text-emerald-500'
                    : message.length > 70
                      ? 'text-orange-500'
                      : message.length > 60
                        ? 'text-yellow-500'
                        : 'text-primary'
                }`}
              >
                {80 - message.length}
              </span>
            </div>
          </div>
          <Button
            className="w-full h-12 font-semibold rounded-xl transition-all duration-300 transform hover:scale-[1.01] border-0 outline-none text-white disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            style={{ backgroundColor: '#10b981', color: '#ffffff' }}
            type="button"
            disabled={isSubmitting}
            onClick={handleSendMessage}
          >
            <Send className="mr-2 h-5 w-5 inline text-white" />
            {isSubmitting ? 'Publicando...' : 'Publicar Comunicado'}
          </Button>
        </CardContent>
      </Card>
    );
  },
);

export default StudentMessageArea;
