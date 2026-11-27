# Портфолио — Product Designer

Статический сайт-портфолио: главная с превью кейсов и отдельные страницы для каждого кейса с интерактивными прототипами.

Без сборки и зависимостей — чистые HTML, CSS и JavaScript.

## Структура

```
index.html            главная: интро, кейсы, концепты, контакты
styles.css            все стили (светлая и тёмная тема)
main.js               логика и тексты RU / EN (объект I18N)
assets/               изображения и превью
pfm/ crm/ portal/     страницы кейсов
design-system/ health/ rosbank/
go-invest/ partner-earnings/   концепты
```

## Запуск локально

```bash
python3 -m http.server 5173
```

Затем откройте http://localhost:5173

## Деплой

Сайт статический — подойдёт Vercel, Netlify или GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).
