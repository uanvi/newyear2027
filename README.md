# Новорічні листівки 2027

- [Муркотливого року!](https://uanvi.github.io/newyear2027/murr/) — інтерактивна листівка з котом.
- [З першого «МЕ»](https://uanvi.github.io/newyear2027/me/) — фотобудка з козами.
- [Я сама!](https://uanvi.github.io/newyear2027/sama/) — кіт і Коза змінюють рік. [Відео](https://uanvi.github.io/newyear2027/sama/media/Ya-sama.mp4)

Готові файли `murr/index.html`, `me/index.html` і `sama/index.html` відкриваються у браузері без інтернету. Редактор у листівці з котом створює персональні привітання, а у фотобудці можна підписати й завантажити фото.

Вихідні файли кожної листівки лежать у її папці `src/`, а відео, знімки, обкладинки і звук — у `media/`. Після змін оновіть відповідну сторінку за допомогою Node.js.

```sh
node murr/build.mjs
node me/build.mjs
node sama/build.mjs
```

GitHub Pages публікує кореневу папку гілки `main`. Коренева адреса відкриває листівку з котом і передає їй параметри персоналізації.

## [Англомовні листівки](https://uanvi.github.io/newyear2027/en/)

| Листівка | Відео |
| --- | --- |
| [Happy Mew Year!](https://uanvi.github.io/newyear2027/en/murr/) | [9∶16](https://uanvi.github.io/newyear2027/en/murr/media/Happy-Mew-Year.mp4) · [4∶5](https://uanvi.github.io/newyear2027/en/murr/media/Happy-Mew-Year-4x5.mp4) · [1∶1](https://uanvi.github.io/newyear2027/en/murr/media/Happy-Mew-Year-1x1.mp4) |
| [Say Cheese!](https://uanvi.github.io/newyear2027/en/me/) | [9∶16](https://uanvi.github.io/newyear2027/en/me/media/Say-Cheese.mp4) |
| [I’ve Got This!](https://uanvi.github.io/newyear2027/en/sama/) | [9∶16](https://uanvi.github.io/newyear2027/en/sama/media/Ive-Got-This.mp4) |

Після збірки українських версій запустіть `node en/build.mjs`. Переклади зберігаються в `en/strings.txt`, додаткові літери плакатного шрифту в `en/latin.js`. Англомовні сторінки також працюють без інтернету.

Для експорту відео з оригінальним звуком потрібні FFmpeg та `@napi-rs/canvas`. Запустіть `node en/media.cjs murr`, замінивши останній аргумент на `me`, `sama`, `portrait` (кіт 4∶5) або `square` (кіт 1∶1) для інших форматів.

## Статистика

Підсумки доступні в акаунті власника Cloudflare у базі D1 `newyear2027-stats`, таблиця `totals`. Лічильник `murr_view` зростає при завантаженні листівки з котом, а `me_photo` після кожного нового знімка. Перегляд галереї й повторне завантаження фото не впливають на підсумок.

Українські й англійські версії використовують спільні лічильники. Листівка `sama` подій не надсилає.

Код приймання подій і схема бази містяться в `analytics/`. Листівки надсилають лише назву події. Cloudflare Worker приймає події та оновлює лічильники. Публічного читання підсумків немає.
