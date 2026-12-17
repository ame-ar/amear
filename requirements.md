# Requisitos do site ameAr Climatização

## Objetivo
Criar um site institucional inspirado na estrutura e experiência do endereço https://www.amearcondicionado.com.br/, reproduzindo a identidade visual, logo, imagens e estrutura do site atual, com foco em pedidos de orçamento. A página inicial deve permanecer fiel ao site de referência; a expansão principal é criar uma página por serviço.

## Conteúdo e navegação
- Página inicial com apresentação da empresa, chamada de contato e quatro destaques de serviço: manutenção; limpeza e higienização; instalação; PMOC e laudo técnico.
- Uma página própria, acessível por navegação interna, para cada um desses quatro serviços, com conteúdo mais extenso e exclusivo.
- Manter referência de atendimento somente em Porto Alegre e nome ameAr Climatização. O único canal público de contato é o WhatsApp (51) 98542-1945; não exibir telefone, link de ligação nem propriedade de telefone nos dados estruturados.
- Incluir chamadas para orçamento somente pelo WhatsApp.
- Manter apenas um botão flutuante persistente do WhatsApp em todas as páginas, inspirado no botão do Lead Odonto Digital: círculo de 56 px no desktop, ícone, anel pulsante e rótulo no hover; o destino permanece o WhatsApp da ameAr. Em telas móveis, manter um círculo compacto (48 px) fixo no canto inferior direito, respeitar as safe areas e reservar espaço livre no final do rodapé para não encobrir seu conteúdo; preservar título e ações das páginas de serviço antes da foto e ajustar CTAs para telas estreitas.

- No menu desktop, passar o cursor sobre “Serviços” deve abrir um painel lateral com os quatro serviços; a seta também abre/fecha esse painel e o texto mantém navegação para a seção da página inicial.

## SEO e acessibilidade
- Conteúdo em português brasileiro, útil e específico para intenção local e serviço; sem promessas de ranking garantido nem alegações factuais inventadas.
- Títulos, descrições, headings, canonical/Open Graph quando origem pública real estiver configurada, dados estruturados coerentes, links internos e alt text descritivo.
- Favicon na URL deve usar o símbolo original da logo ameAr.
- Exibir em todas as páginas o mesmo selo compacto, visualmente destacado e clicável de avaliação Google, apontando ao perfil compartilhado, mantendo a nota e a contagem idênticas; disponibilizar o link também nos rodapés. O resultado público do perfil Google da ameAr em Porto Alegre informa nota 5,0/5 e 203 avaliações (consulta em 16/12/2026); exibir a contagem observada, sem usar números da referência.
- HTML inicial com conteúdo significativo, URLs legíveis, rotas amigáveis, sitemap.xml, robots.txt e manifesto de rotas.
- Imagens adequadas aos serviços, dimensionadas/comprimidas para web e com nomes e textos alternativos úteis.
- Layout responsivo, acessível por teclado e com boa legibilidade.

## Design e plataforma
- Reproduzir com fidelidade a identidade visual e a estrutura do site de referência, reutilizando o logo e as imagens originais acessíveis no site.
- Não propor uma nova direção de marca nem reorganizar a página inicial sem solicitação. Alterar os textos apenas quando necessário para SEO e conteúdo exclusivo nas páginas de serviço.
- Site estático público sem conta, servidor de aplicação ou banco de dados; preview pelo runtime Webdev.
- Build multipágina com Vite para importar no Vercel usando Framework Preset `Vite`, `npm ci`, `npm run build` e diretório de saída `dist/`; manter todas as quatro rotas de serviço, imagens e documentos públicos de SEO na saída.
