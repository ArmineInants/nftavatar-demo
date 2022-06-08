# SENTRY DEBUG ENHANCER

Стартует Sentry с определенными настройками стектрейса.
Добавляет Sentry объект в глобальное пространство `window.Sentry`
Расширяет объект Sentry параметром: `debugger`

## Инициализация
Устанавливается как script index.html

```html
<script src='%PUBLIC_URL%/_sentry.debug-enhancer.js'></script>
```

## Sentry.debugger

Кастомное свойство `Sentry.debugger` добавляет интерфейс, упрощающий (стандартизирующий в рамках проекта) отправку
дев. событий на сервер Sentry для анализа пользовательских ошибок. Автоматически регистрирует уникальный тег client:id
и сохраняет его в локальном хранилище браузера что позволяет воспроизводить его даже после перезагрузки страницы.

### prop: Sentry.debugger.eventTypes
Выводит список зарегистрированных дев. эвентов в системе

### prop: Sentry.debugger.clientID
Обрабатывающий сигнал Sentry: `SOURCE_LOADING_ERROR_EVENT`  
Исправление для: см. issue https://jira.allmeinfra.xyz/browse/NOVATAR-627

### method: Sentry.debugger.newEvent(type{EventType}, message{string}, context{Object}) => Event

Позволяет создавать и отправляет новое дебаг сообщение в Sentry logger.

Пример:
```javascript
const type = Sentry.debugger.evetTypes.SOURCE_LOADING_ERROR_EVENT // любое зарегистрированное событие. См. #процедура регистрации новых DE (DevEvents)
const message = 'some message will be displaed in Sentry issue list'
const context = {anyProp: 'some description'} //любое количество параметров с уточняющей информации для разработчика. 
const event = Sentry.newEvent()
```

## Sentry.debugger -> Event 

### method: Event.addContext(context) => void
Позволяет добавить дополнительный контекст до момента отправки сообщения.

### method: async Event.sent() => void
Отправляет сообщение на сервер.


## Метод работы

### Регистрация и хранение CID (ClientID)
CID - уникальный идентификатор клиента (браузера). Генерируется через рандомную функцию hashString.  
Храниться в localStorage переменной `CID`  
В случае если клиент ранее не открывался, то CID для него будет сгенерирован заного.  
В случае если клиент очистит КЭШ - CID будет удален из локальной памяти и сформирован заного при следующем сеансе, в таком случае
лог по старому CID невозможно будет идентифицировать в Sentry.

### Регистрация нового сигнала

Для регистрации нового CID необходимо выполнить следующие шаги:
1. Добавить новый тип сигнала в переменную `REGISTER_EVENT_TYPES` см. `public/_sentry.debug-enhancer.js`
2. Запрограммировать выполнение нового сигнала
3. Добавить описание сигнала в реестр SDE ([wiki: web_Список SDE](https://wiki.allmeinfra.xyz/pages/viewpage.action?pageId=343212121))
4. Сообщить команде разработки проекта о регистрации нового сигнала и как его интерпретировать в логах Sentry

### Удаление сущестующего сигнала

Проводится в случаях когда сигнал больше не нужен для мониторинга.

1. Удалить тип сигнала из переменной `REGISTER_EVENT_TYPES` см. `public/_sentry.debug-enhancer.js`
2. Установить дату выемки сигнала в реестр SDE ([wiki: web_Список SDE](https://wiki.allmeinfra.xyz/pages/viewpage.action?pageId=343212121))
3. Удалить имплементацию сигнала в коде
4. Уведомить команду разработки проекта о прекращении действии сигнала

## Выявленные проблемы

- При очистке кэш браузера происходит обновление CID. Идентификация клиента по старому CID в Sentry фактичесчки становиться не актуальной.

## Приложение 1: Список сигналов

Таблица с введенными дебаг сигналами см. [wiki: web_Список SDE](https://wiki.allmeinfra.xyz/pages/viewpage.action?pageId=343212121)

