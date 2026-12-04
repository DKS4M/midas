MIDAS v0.5 Intelligent Radar
Atualização baseada no pacote v0.4.1. Sem novas tabelas ou APIs pagas.
Antes de publicar: exporte backups criptografados de ambos os espaços e guarde a versão anterior. Extraia este ZIP e substitua os arquivos na raiz do repositório GitHub Pages, incluindo radar.js. Aguarde a publicação e reabra o aplicativo. O cache PWA mudou para v050.
Radar: cadastre oportunidades ou importe JSON pelo Vox Bridge. O campo opportunities é opcional no esquema version:1; respostas antigas continuam aceitas. Dados do Radar ficam em settings.radar da tabela já existente, separados por espaço. Score subjetivo: potencial 40%, baixo esforço 25%, baixo risco 25%, custo zero 10%. A pesquisa e importação são manuais. Não há coleta automática de vagas nem garantia de ganhos.
Teste após publicar: login, troca de espaços, cadastro, filtros, conversão em projeto e missão, importação antiga e nova, sincronização entre contas, conflito e backup/restauração. Não execute testes destrutivos com dados reais. Testes locais realizados: sintaxe JS, score máximo, importação antiga/nova e rejeição de URL javascript. Não testado contra Supabase real nem em navegador móvel.

 v0.5.2 Smart Update: verificação ao abrir, retornar e a cada minuto visível; atualização mediante confirmação; cache offline preservado. Na migração inicial, feche e reabra ou recarregue uma vez. Não há migração SQL.

 v0.5.3 Radar UX: campos rotulados, escala de 1 a 5 com descrições, formulário responsivo e validação em português. Primeiro passo continua obrigatório. Sem alteração no esquema ou score. Cache v053. Testar em navegador após publicar.
