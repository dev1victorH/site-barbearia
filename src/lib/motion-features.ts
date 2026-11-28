// Carregado só depois da primeira tela (LazyMotion em routes/__root.tsx): as
// animações do framer-motion (inclusive layoutId) continuam iguais, mas o código
// delas sai do JavaScript que o celular precisa baixar antes de mostrar o site.
export { domMax as default } from "framer-motion";
