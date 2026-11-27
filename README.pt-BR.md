# Viagens / Vue 3

[Read in English](./README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

Agência de viagens online em Vue 3 + Tailwind: site público (busca de voos/hotéis/pacotes, destinos, detalhe com itinerário, minhas viagens, checkout com voucher) e área da agência com dashboard (reservas, receita, destinos), reservas, pacotes, clientes e financeiro. i18n pt-BR/en/es, PWA, dark mode.

## Destaques

- Busca de voos, hotéis e pacotes com filtros
- Pacote com itinerário dia-a-dia + checkout/voucher
- Minhas viagens (próximas/passadas)
- Dashboard: reservas, receita, destinos populares
- i18n pt-BR/en/es, PWA, dark mode

## Telas em destaque

- Buscar: Voos, hotéis e pacotes
- Pacote: Itinerário e reserva
- Minhas viagens: Próximas e passadas
- Dashboard: Reservas e destinos

## Stack

- Vue 3
- TypeScript
- Vite 6
- Tailwind CSS v4
- Pinia
- Vue Router 4
- ApexCharts
- VeeValidate

## Requisitos

- Node.js 20 ou mais novo, com npm

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento mostra a URL local para abrir.

Conta de demonstração:

- `agente@viagens.com` / `demo123`

## Build de produção

```bash
npm run build
```

Gera o pacote de produção em `dist/`; para conferir localmente, `npm run preview`. Qualquer hospedagem estática serve; para as rotas no cliente, redirecione caminhos desconhecidos para `index.html`.

## Estrutura do projeto

```
src/
├── assets/  styles
├── components/  app, layout, travel, ui
├── composables/
├── data/
├── i18n/  locales
├── lib/
├── router/
├── stores/
├── views/  app, public
```

## Outras tecnologias

Este template também existe em outras 4 tecnologias, com as mesmas telas e a mesma identidade visual. Todas são gratuitas:

- React 19: https://github.com/danilo62x/travel-react
- Angular 19: https://github.com/danilo62x/travel-angular
- Laravel 11: https://github.com/danilo62x/travel-laravel
- HTML estático: https://github.com/danilo62x/travel-html

Mais templates gratuitos (painéis admin, sistemas por segmento e apps Flutter): https://github.com/danilo62x?tab=repositories

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.
