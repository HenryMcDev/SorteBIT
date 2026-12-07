import { useState } from 'react';
import { Loader2, Trash2, TriangleAlert } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

const ITENS = ['Seu cadastro e login', 'Saldo de CashBIT', 'Fotos e participações', 'Resgates, inclusive prêmios não entregues'];

/** Botão de exclusão de conta com janela de confirmação. */
const ExcluirContaDialog = ({ onConfirmar }: { onConfirmar: () => Promise<void> }) => {
  const [aberto, setAberto] = useState(false);
  const [excluindo, setExcluindo] = useState(false);

  const confirmar = async () => {
    setExcluindo(true);
    await onConfirmar();
    setExcluindo(false);
    setAberto(false);
  };

  return (
    // Enquanto exclui, a janela não pode ser fechada
    <Dialog open={aberto} onOpenChange={(novo) => !excluindo && setAberto(novo)}>
      <DialogTrigger className="inline-flex items-center gap-2 text-sm font-medium text-red-600 hover:underline dark:text-red-400">
        <Trash2 className="h-4 w-4" />
        Excluir minha conta
      </DialogTrigger>

      <DialogContent className="w-[calc(100%-2rem)] max-w-sm gap-5 rounded-3xl border-zinc-200 bg-white p-6 text-center dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-950/50">
          <TriangleAlert className="h-8 w-8 text-red-600 dark:text-red-400" />
        </div>

        <div className="space-y-2">
          <DialogTitle className="text-center text-xl font-black text-zinc-900 dark:text-white">
            Excluir sua conta?
          </DialogTitle>
          <DialogDescription className="text-center text-sm text-zinc-500 dark:text-zinc-400">
            Tem certeza? Tudo o que é seu no sistema será apagado:
          </DialogDescription>
        </div>

        <ul className="space-y-2 rounded-2xl bg-zinc-50 p-4 text-left text-sm text-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-300">
          {ITENS.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Trash2 className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
              {item}
            </li>
          ))}
        </ul>

        <p className="text-sm font-bold text-red-600 dark:text-red-400">Essa ação não pode ser desfeita.</p>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setAberto(false)}
            disabled={excluindo}
            className="h-12 rounded-xl bg-school-blue-600 text-sm font-bold text-white hover:bg-school-blue-700 disabled:opacity-50"
          >
            Manter minha conta
          </button>
          <button
            type="button"
            onClick={confirmar}
            disabled={excluindo}
            className="flex h-12 items-center justify-center gap-2 rounded-xl text-sm font-bold text-red-600 hover:bg-red-50 disabled:opacity-70 dark:text-red-400 dark:hover:bg-red-950/40"
          >
            {excluindo ? (<><Loader2 className="h-4 w-4 animate-spin" /> Excluindo...</>) : 'Sim, excluir tudo'}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ExcluirContaDialog;
