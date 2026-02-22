# The Novatar Project

## Running the frontend (demo mode)

The original backend is no longer available. The app runs with **mocks on by default** (no `.env` needed). The UI and flows are unchanged; once a backend is added and mocks are turned off, the same functionality will work with real data.

1. **Install dependencies**
   ```bash
   yarn install
   ```

2. **Generate the mock service worker** (required once for MSW):
   ```bash
   yarn mock:init
   ```

3. **Start the app**
   ```bash
   yarn start
   ```

All API calls are intercepted by [MSW](https://mswjs.io/) and return mock data. To use a real API instead, set `USE_MOCKS = false` in `src/constants/constants.ts` and configure the API host (e.g. via `.env`). The app is built to work with a real backend—no code changes are required beyond disabling mocks and pointing to your API.

## Общие настройки

### Установить техническу заглушку на сайт
Требуется изменить параметр `maintenance.enabled = true` в setting service.  
Операция проивзодится силами devOps.

## Дебаггинг системы
### Sentry log и кастомизированный евент емиттер.
см. public/docs/sentry.debug-enhancer.md
см. public/_sentry.debug-enhancer.js

### Просмотр дев контекстной информации через страницу сайта
1. Откройте сайт в браузере
2. Скрольте вниз экрана до футера
3. Выполните тройной клик/тап по году в строке `© 2022 Novatar. All rights reserved.`
4. Должен произойти автоматический переход на страницу дев информации `/debug-info`

## Удаленное конфигурирование проекта. Settings-server/settings

Позволяет получать с сервера глобальные настройки проекта.  
`GET: https://project-host/settings-service/settings`

### coinbase

### imageCdnUrl

### infura

### maintenance

### mediaUrl

### metamask

### network

Инициализация происходит в rootController. см. методы [warmup(), fetchAppSettings()](src/controllers/RootController.ts)

## Экран граффити

### Скролл
Для десктопа используется кастомный скролл `<CustomScroll>`. Что бы дать возможность пользователю скролить через тачпад в любом направлении (горизонтально, по диагонали) и скролить стену с помощью перетаскивания.
Для планшетов и мобильных устройств, используется дефолтный скролл.

### Процесс обновления стены
Сноска:
- _v1 - текущая версия файла.
- static сервер - репозиторий для хранения больших статических файлов. Название репозитория: `media-thenovatar`
- Текущая версия стены и файл с информацией о граффити находятся на static сервере.

1. Импорт стены с дизайна со всеми граффити в размере @1x, @2x и в формате jpg.
2. Создать копии этих картинок в формате webp. Использовать для этого ресурс: https://squoosh.app/
3. Сжатие оригинальных картинок(jpg) через https://compresspng.com/
4. В итоге должны получить 4 версии изображения стены: `graffiti-wall_v1.jpg`, `graffiti-wall_v1@2x.jpg`, `graffiti-wall_v1.webp`, `graffiti-wall_v1@2x.webp`.
5. Добавление координат и размеров новых граффити в файл `graffiti_v1.json`.
6. Обновить файлы на static сервере (Как обновлять? см. инструкцию в репозитории `media-thenovatar`)
7. Привести к соответствию версии новых файлов на static сервере и в файле `src/constants/static.ts`. А именно переменные `graffitiPath` и `graffitiWallPath`.

Пример данных о конкретном граффити:
```json
{
    "geometry": {
        "top": 380,
        "left": 1429,
        "width": 200,
        "height": 52
    },
    "user": "elonmusk" // никнейм автора граффити в твиттере
}
```

Interface:
```ts
interface IGeometry {
    top: number,
    left: number,
    width: number,
    height: number,
}

interface ITag {
    user: string;
    geometry: IGeometry;
}

### Тестовые ручки
    Описываются в RootController
    testsale.setTime(0) - обнуляет каунтер через 0 минут. Можно указать любое количество минут, когда остановить каунтер (в том числе дробное)
    testsale.setGrowTime(0) - обнуляет каунтер взросления через 0 минут. Можно указать любое количество минут, когда остановить каунтер (в том числе дробное)
    testsale.setAmount(0) - устанавливает количество оставшихся для продажи аватаров
    testsale.setPrice(1.2) - устанавливает цену продажи
```
