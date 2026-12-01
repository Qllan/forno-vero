# Forno Vero — Учебный сайт неаполитанской пиццерии (ПЗ-18)

Авторы: Фагаманов Ильгам, Иванов Богдан (группа 9ИСИП-42П-23(27)).

- **Опубликованный сайт:** https://qllan.github.io/forno-vero/
- **Макет в Figma:** https://www.figma.com/design/vEyq251VlsCbqgI0KICwDR/Untitled

## Состав проекта
- 8 самостоятельных HTML-страниц (`index.html`, `about.html`, `menu.html`, `pizza-margherita.html`, `catering-and-sets.html`, `journal.html`, `article-dough.html`, `contacts.html`) — на каждой не менее 3 содержательных секций, уникальные `title`, `meta description`, `canonical` и `h1`.
- `css/style.css` — единая таблица стилей без inline-стилей, адаптивная вёрстка (320, 390, 768, 1440 px).
- `js/main.js` — мобильное меню + 3 полезные функции JS:
  1. Фильтр и поиск меню по категориям, особенностям вкуса и составу (`menu.html`).
  2. Калькулятор заказа на компанию с автоматическими скидками 10% и 15% (`catering-and-sets.html`).
  3. Учебная форма бронирования стола с валидацией имени, телефона, даты/времени работы зала и количества гостей (`contacts.html`).
- `favicon.svg` — векторная иконка сайта.
- `sitemap.xml` — карта сайта с полными URL всех 8 страниц.

## Перечень изображений (`images/`)
Все изображения подготовлены в едином формате 960×720 px (сгенерированы специально для учебного проекта Forno Vero):
- `oven-hero.jpg` — дровяная кирпичная печь с пиццей на лопате (`index.html`, `menu.html`);
- `margherita-doc.jpg` — неаполитанская пицца Маргарита DOC с базиликом (`index.html`, `menu.html`, `pizza-margherita.html`);
- `pasta-carbonara.jpg` — домашняя паста ригатони карбонара (`index.html`, `menu.html`);
- `dough-48h.jpg` — шарики теста 48-часовой ферментации в деревянном ящике (`index.html`, `about.html`, `menu.html`, `journal.html`, `article-dough.html`);
- `interior-hall.jpg` — зал ресторана с деревянными столами и открытой печью (`about.html`);
- `chef-ilham.jpg` — портрет шеф-пиццайоло Ильгама Фагаманова у печи (`about.html`);
- `chef-bogdan.jpg` — портрет бренд-шефа Богдана Иванова за столом с пастой (`about.html`).
