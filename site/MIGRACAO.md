# Pardilhó — Em Volta de Nós

Versão 10 · ca64b58f2df08536c7073f262f5fa11d750ec487

A pasta site contém os ficheiros originais do projeto Astro, incluindo a configuração de alojamento anterior, e dois ficheiros adicionais, pages.mjs e este guia. A pasta docs está pronta a publicar. Apenas os caminhos dos recursos são adaptados na cópia compilada. Inclui os ícones do Leaflet e .nojekyll.

## Publicação

Em Settings → Pages → Build and deployment, escolher Deploy from a branch, main e /docs. Guardar com Save. O endereço previsto sem domínio personalizado é https://rodrigo-p-oliveira.github.io/pardilho-em-volta-de-nos/. Manter o ficheiro .nojekyll para servir a pasta _astro.

## Desenvolvimento

Com Node.js 24 e npm, a partir da pasta site, executar npm ci para instalar as dependências do package-lock.json e npm run dev para trabalhar localmente. Os ficheiros gerados e a pasta node_modules são dispensáveis na distribuição.

Para atualizar docs após editar o código, executar na pasta site

    npm run build
    node test.mjs
    node maptest.mjs
    node pages.mjs

Rever as alterações em docs e site antes de as enviar. O script não apaga ficheiros antigos. A partir da pasta que contém docs, executar python3 -m http.server 8000 e abrir http://localhost:8000/docs/#mapa para testar. A abertura direta de index.html em file:// pode bloquear o mapa.

## Dados

O mapa lê public/pardilho.json na pasta site. A versão publicada recebe uma cópia em docs. O agente territorial continua separado. Não há sincronização automática com folhas de cálculo.
