# ДЗ 31 — Less и Live Sass Compiler

## Что внутри

| Файл | Назначение |
| --- | --- |
| `.vscode/settings.json` | настройки расширения Live Sass Compiler (автокомпиляция в `css/`) |
| `styles.less` | исходник: две переменные и LESS-функция, создающая блок |
| `css/styles.css` | результат компиляции |
| `index.html` | демонстрация скомпилированного блока |

## Как выполнить в VS Code

1. Установите расширение **Live Sass Compiler** (Glenn Marks) — панель Extensions (`Ctrl+Shift+X`), поиск `Live Sass Compiler`.
2. Настройки компиляции уже лежат в `.vscode/settings.json`: формат `expanded`, файл сохраняется в папку `css/`, source map отключён.
3. Откройте папку `dz-31-less` целиком (File → Open Folder), иначе `.vscode/settings.json` не применится.
4. Нажмите **Watch Sass** в строке состояния внизу окна.
5. Откройте `styles.less`. Переменные `@box-width: 320px` и `@box-height: 180px` задают размеры, функция `.block(@width; @height)` создаёт стили блока.
6. После сохранения файла появится `css/styles.css` — он уже включён в `index.html`.

## Переменные и функция

```less
@box-width: 320px;
@box-height: 180px;

.block(@width; @height) {
  width: @width;
  height: @height;
  /* ...остальные свойства... */
}

.demo {
  .block(@box-width; @box-height);
}
```

Чтобы изменить блок, достаточно поменять значения переменных — CSS пересоберётся автоматически.

## Примечание

Live Sass Compiler штатно компилирует Sass/SCSS. Если расширение не подхватывает `.less`, установите **Less Compiler** (или **Easy LESS**) с теми же настройками вывода в `css/`. Итоговый `css/styles.css` в папке уже собран и работает без расширения.
