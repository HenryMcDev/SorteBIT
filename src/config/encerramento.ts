import { useEffect, useState } from 'react';

/** Modo encerramento do programa. Para reabrir o site, mude para `false`. */
export const ENCERRADO = true;

/** Último instante para resgatar prêmios (horário de Brasília). */
export const PRAZO_RESGATE = new Date('2027-01-10T23:59:59-03:00').getTime();

/** Fim da janela de resgates de dezembro (a vitrine só aceita do dia 1 ao 10). */
export const FIM_JANELA_DEZEMBRO = new Date('2026-12-10T23:59:59-03:00').getTime();

let horaServidor: Promise<number> | null = null;

// Diferença entre o relógio do servidor do site e o do aparelho.
// Se a consulta falhar, vale o relógio do aparelho.
const buscarDiferenca = () => {
  horaServidor ??= fetch('/index.html', { method: 'HEAD', cache: 'no-store' })
    .then((resposta) => {
      const data = Date.parse(resposta.headers.get('date') ?? '');
      return Number.isNaN(data) ? 0 : data - Date.now();
    })
    .catch(() => 0);
  return horaServidor;
};

/** Horário atual conferido com o servidor; `null` enquanto consulta. */
export const useAgora = () => {
  const [agora, setAgora] = useState<number | null>(null);

  useEffect(() => {
    let ativo = true;
    buscarDiferenca().then((diferenca) => {
      if (ativo) setAgora(Date.now() + diferenca);
    });
    return () => {
      ativo = false;
    };
  }, []);

  return agora;
};
