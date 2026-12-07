import { CalendarClock } from 'lucide-react';
import { FIM_JANELA_DEZEMBRO, PRAZO_RESGATE, useAgora } from '@/config/encerramento';

const AvisoPrazo = ({ className = '' }: { className?: string }) => {
  const agora = useAgora();
  if (agora === null || agora > PRAZO_RESGATE) return null;

  const dias = Math.floor((PRAZO_RESGATE - agora) / 86_400_000);
  const contagem = dias === 0 ? 'Hoje é o último dia!' : dias === 1 ? 'Falta 1 dia' : `Faltam ${dias} dias`;

  return (
    <div
      role="status"
      className={`rounded-2xl border border-school-yellow-300 bg-school-yellow-50 dark:border-school-yellow-800/50 dark:bg-school-yellow-900/20 p-4 text-left ${className}`}
    >
      <div className="flex items-start gap-3">
        <CalendarClock className="w-6 h-6 shrink-0 text-school-yellow-700 dark:text-school-yellow-400" />
        <div className="space-y-1 text-sm text-school-yellow-900 dark:text-school-yellow-100">
          <p className="text-base font-bold">Resgate seus prêmios até 10/01/2027</p>
          <p>Depois dessa data o sistema será encerrado.</p>
          <p>
            Janelas de resgate:{' '}
            <strong>{agora <= FIM_JANELA_DEZEMBRO ? 'até 10/12/2026 e de 01 a 10/01/2027' : 'de 01 a 10/01/2027'}</strong>.
          </p>
          <p className="font-semibold">{contagem}</p>
        </div>
      </div>
    </div>
  );
};

export default AvisoPrazo;
