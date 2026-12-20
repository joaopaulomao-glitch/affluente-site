# Affluente

Site de abastecimento industrial em Next.js e TypeScript.

Use Node.js 20.9 ou superior. Instale as dependências com `npm ci` e execute `npm run dev` para desenvolvimento. Para verificar a aplicação, execute `npm test`, `npm run build` e `npm start`.

As datas das aulas usam o horário de Manaus. O calendário, os contatos e o Radar ficam em `conteudo/`. Os testes de formulários usam serviços simulados. Sem a integração configurada no servidor, a aplicação recusa os envios e oferece um canal alternativo.

Mantenha credenciais fora do repositório. O arquivo `.env.example` contém apenas os nomes das variáveis e o valor padrão da medição.
