# FreeBibles

Catálogo aberto, documentação de licenças e explorador comparativo de textos bíblicos em **domínio público** ou sob **licenças abertas** (CC0, CC BY, CC BY-SA).

## Objetivo

Muitas revisões modernas da Bíblia em português (ARA, ARC, NVI, NAA, NTLH, NVT, ACF, etc.) possuem direitos autorais restritivos e não podem ser redistribuídas livremente em aplicativos open-source.

O **FreeBibles** centraliza:
- **Auditoria de licenças** e links para as fontes primárias (`eBible.org`, Wikisource, repositórios oficiais).
- **Textos de atribuição** prontos para exibição ao usuário final.
- **Comparação lado a lado** de trechos para avaliação de clareza, ortografia e tradição textual.
- **Documentação do formato JSON** compatível com o [`biblereaderapp`](../biblereaderapp).

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```
