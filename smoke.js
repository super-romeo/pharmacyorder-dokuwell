/* Комплект pharmacy-wholesaler-price-compare. Аналитику ставит контейнер Google Tag Manager (СМ-09 «Смоков»):
   код контейнера стоит в каждой странице, smoke.js только кладёт события в dataLayer.
   Форма почты заводится основной сессией (П-84); пока FORM_ID пуст — красная полоса. */
window.SMOKE = {
  KIT: "pharmacy-wholesaler-price-compare",
  GTM_ID: "GTM-TDP2VVSH",  /* контейнер Google Tag Manager этого комплекта — номер дают «Смоки» (СМ-09); пока пусто — предупреждение в консоли */
  FORM_ID: "6b214d4dba5f02343d21466b"   /* Яндекс.Форма «сообщить о запуске», одно поле; после отправки — переход на экран оплаты с ?sent=1 */
};

/* Движок — общий, грузится страницей следом за этим файлом: https://super-romeo.github.io/smoki-base/v1/smoke-gtm.js (СМ-23). */
