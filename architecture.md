# Arquitetura e direção visual — ameAr Climatização

## Arquitetura
- Site estático multipágina em HTML semântico, CSS e JavaScript leve, compilado pelo Vite para `dist/`; sem aplicação de servidor ou banco de dados.
- Entradas estáticas: `/index.html`, `/servicos/manutencao/index.html`, `/servicos/limpeza-higienizacao/index.html`, `/servicos/instalacao/index.html` e `/servicos/pmoc-laudo-tecnico/index.html`.
- Navegação por links HTML reais, conteúdo já presente no documento entregue, metadados declarados por página; evitar dependência de renderização client-side para indexação.
- Recursos em `assets/`, processados pelo Vite e preservados em `dist/assets/`; documentos `sitemap.xml`, `robots.txt`, `manus-routes.json` copiados para a saída estática. Deploy compatível com Vercel usando o preset Vite, `npm ci`, `npm run build` e saída `dist/`.
- Endereços canônicos e `og:url` só após confirmação/configuração de origem pública real.

## Direção visual
- Movimento: editorial técnico contemporâneo aplicado a serviços residenciais e comerciais de climatização.
- Princípios: confiança sem exageros; utilidade antes de slogans; leitura clara em celular; CTAs próximos aos conteúdos de decisão.
- Paleta: azul-marinho como estabilidade técnica, azul-claro como ar/limpeza, branco e tons neutros para espaço e contraste.
- Layout: cabeçalho horizontal, hero amplo com fotografia de climatização em ambiente realista, seção de serviços, provas de confiança, explicações e contatos; páginas internas com breadcrumb, título, imagem específica, conteúdo escaneável e CTA.
- Elementos recorrentes: acentos curvos/linhas de fluxo de ar; pequenos pictogramas lineares; botão WhatsApp proeminente.
- Interação: links simples, navegação acessível e menu móvel direto; em telas estreitas, manter o CTA do WhatsApp compacto e fixo no canto inferior direito, respeitando safe-area e reservando espaço no fim do rodapé; preservar o tamanho e a posição desktop; priorizar texto e ações antes das imagens nas páginas de serviço; animação sutil e respeitosa a `prefers-reduced-motion`.
- Tipografia: sans-serif legível com escala clara entre H1, títulos de seção e corpo; carregar fontes do sistema/local para desempenho.
- Marca: ameAr Climatização, serviço próximo e confiável para Porto Alegre e região; personalidade técnica, transparente e cuidadosa.
- Voz: direta, útil e local, sem superlativos ou garantias de resultado/ranking. Exemplos: “Ar-condicionado em dia, com orientação técnica clara.” “Conte o que está acontecendo e solicite uma avaliação.”
- Logo/ícone: wordmark tipográfico original simples, com símbolo abstrato de fluxo de ar; não inventar selo de certificação.
