import { Link } from 'react-router-dom';
import { Gift, Info, Mail, MapPin } from 'lucide-react';
import AvisoPrazo from '@/components/AvisoPrazo';
import { PRAZO_RESGATE, useAgora } from '@/config/encerramento';
import { useStudentAuth } from '@/hooks/useStudentAuth';

const Encerramento = () => {
  const { isAuthenticated } = useStudentAuth();
  const agora = useAgora();
  const resgateAberto = agora !== null && agora <= PRAZO_RESGATE;
  const finalizado = agora !== null && agora > PRAZO_RESGATE;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-school-blue-50 via-white to-school-yellow-50 dark:bg-zinc-950 dark:bg-none">
      <main className="w-full max-w-md text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <img
          src="/img/uniforme-premiado.webp"
          alt="Uniforme Premiado"
          className="mx-auto h-40 md:h-48 w-auto object-contain drop-shadow-md animate-float"
        />

        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-black tracking-tight text-school-blue-900 dark:text-white">
            {finalizado ? 'Programa encerrado' : 'Chegamos ao fim!'} 🎓
          </h1>
          <p className="text-base md:text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            Obrigado a cada aluno e professor que participou desta jornada do Uniforme Premiado.
          </p>
        </div>

        <section className="rounded-2xl border-2 border-school-blue-600 bg-white p-5 shadow-lg dark:border-school-blue-400 dark:bg-zinc-900">
          <h2 className="mb-2 flex items-center justify-center gap-2 text-sm font-black uppercase tracking-wide text-school-blue-700 dark:text-school-blue-300">
            <Info className="h-5 w-5" />
            Por que estamos encerrando?
          </h2>
          <p className="text-lg font-semibold leading-snug text-zinc-900 dark:text-white">
            Devido à baixa utilização do site, tivemos que encerrá-lo.
          </p>
        </section>

        {resgateAberto && (
          <div className="space-y-3">
            <div className="flex items-start gap-3 rounded-2xl border border-school-blue-200 bg-school-blue-50 p-4 text-left dark:border-school-blue-800/50 dark:bg-school-blue-900/20">
              <MapPin className="w-6 h-6 shrink-0 text-school-blue-600 dark:text-school-blue-300" />
              <p className="text-sm text-school-blue-900 dark:text-school-blue-100">
                Para fazer sua participação no Uniforme Premiado, <strong>procure a recepção</strong>.
              </p>
            </div>
            <AvisoPrazo />
            <Link
              to={isAuthenticated ? '/vitrine' : '/login'}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-school-blue-600 font-bold text-white shadow-lg transition-colors hover:bg-school-blue-700"
            >
              <Gift className="w-5 h-5" />
              Resgatar meus prêmios
            </Link>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">O resgate é feito pelo celular.</p>
          </div>
        )}

        <footer className="space-y-3 border-t border-zinc-200 dark:border-zinc-800 pt-6">
          <img src="/img/logo.png" alt="BIT Educação & Negócios" className="mx-auto h-14 w-auto object-contain dark:hidden" />
          <img src="/img/logo_branca.png" alt="BIT Educação & Negócios" className="mx-auto h-14 w-auto object-contain hidden dark:block" />
          <p className="flex items-center justify-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
            <Mail className="w-4 h-4" />
            bia.bitaraxa@gmail.com
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Encerramento;
