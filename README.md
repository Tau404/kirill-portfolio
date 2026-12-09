# Сайт-визитка Кирилла Хлесткина

Лабораторная работа №7 по информатике. ГУАП, группа 4614.

## Содержимое

- `website/index.html`: содержание и семантическая разметка.
- `website/style.css`: оформление, CSS Grid, мобильная версия.
- `website/script.js`: мобильное меню, просмотр фотографий, проверка формы и подготовка письма.
- `website/assets/`: локальные фотографии и SVG-значок.
- `.github/workflows/pages.yml`: публикация через GitHub Actions.

Все ресурсы сайта хранятся локально. Для работы не нужны npm, сборка или платные сервисы.

## Запуск

Открыть `website/index.html` в браузере или запустить статический HTTP-сервер из папки `website`.

## Публикация

1. Создать публичный репозиторий GitHub и загрузить исходники с сохранением структуры папок.
2. Открыть Settings → Pages → Build and deployment → Source и выбрать GitHub Actions.
3. Отправить изменения в ветку `main` или вручную запустить workflow Publish portfolio to GitHub Pages.
4. После успешного запуска открыть адрес из шага Deploy to Pages. QR-код формируется только для проверенного адреса.

## Форма

Поля «Имя», «Email», «Сообщение» проверяются JavaScript. Форма готовит `mailto`-ссылку и позволяет скопировать текст. Письмо отправляется пользователем из его почтовой программы. Серверного обработчика и автоматической отправки нет.

## Изображения

- `my-laptop.jpg`: оригинальная фотография, предоставленная владельцем сайта.
- `programming.avif`: AltumCode, https://unsplash.com/photos/laptop-computer-showing-codes-zE007SNgcdE
- `analytics.avif`: Luke Chesser, https://unsplash.com/photos/graphs-of-performance-analytics-on-a-laptop-screen-JKUTrJ4vK00

Два снимка Unsplash используются по Unsplash License: https://unsplash.com/license. Они иллюстрируют интересы автора сайта и не изображают его проекты.
