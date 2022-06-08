# The Novatar Project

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



