// Métricas de visita da Vercel. Carregado em todas as páginas, sem depender do React.
import { inject } from '@vercel/analytics';

// O script só existe no site publicado; o servidor local não gera visitas nem erros 404.
const local = ['localhost', '127.0.0.1'].includes(location.hostname);

if (!local) {
  inject({
    // Envia só a página: os parâmetros podem ter o identificador de um SAF salvo.
    beforeSend: (evento) => {
      const { origin, pathname } = new URL(evento.url);
      return { ...evento, url: origin + pathname };
    },
  });
}
