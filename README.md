# AI LMS Platform

Объединённый проект: Django backend + React frontend на одном порту.

---

## Как увидеть и протестировать

### Шаг 1. Backend

```powershell
cd d:\MVP\backend

# Зависимости
pip install -r requirements.txt

# Миграции (создаёт таблицы в БД)
python manage.py migrate

# Суперпользователь — для входа в систему
python manage.py createsuperuser
# Введите email (например admin@company.com), имя и пароль

# Тестовые данные (курсы, тесты, объявления)
python manage.py seed_data
```

### Шаг 2. Запуск

**Вариант A — всё на одном порту (рекомендуется):**

```powershell
cd d:\MVP
.\run.ps1
```

Откройте в браузере: **http://localhost:8000**

**Вариант B — раздельно (для разработки):**

```powershell
# Терминал 1
cd d:\MVP\backend
python manage.py runserver 8000

# Терминал 2
cd d:\MVP\frontend
npm install
npm run dev
```

Откройте: **http://localhost:5173** (фронт проксирует API на 8000)

### Шаг 3. Вход и навигация

1. Откройте **http://localhost:8000** (или 5173)
2. Вас перенаправит на **/login**
3. Войдите с email и паролем суперпользователя
4. После входа откроется дашборд сотрудника
5. В боковом меню:
   - **Моё обучение** — курсы, тесты, встречи
   - **HR Dashboard** — панель HR
   - **Executive** — дашборд руководства
   - **Курсы** — список курсов
   - **Тесты** — тесты, кнопка «New AI test» для генерации из PDF/DOCX
   - **Мониторинг** — прогресс сотрудников
   - **Объявления** — создание и просмотр

6. В правом нижнем углу — **AI Assistant** (чат-виджет)

### Если ничего не видно

- **Пустая страница** — проверьте консоль браузера (F12). Убедитесь, что backend запущен на 8000.
- **401 / редирект на логин** — вы не авторизованы. Войдите через `/login`.
- **Нет данных** — выполните `python manage.py seed_data` в папке backend.

---

## Быстрый старт (кратко)

```powershell
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py seed_data
cd ..
.\run.ps1
```

Откройте **http://localhost:8000** и войдите.

---

## Режим разработки (раздельно)

```powershell
# Терминал 1 — backend
cd backend
python manage.py runserver 8000

# Терминал 2 — frontend (с hot reload)
cd frontend
npm run dev
```

Frontend: http://localhost:5173 (проксирует API на 8000)

---

## Что сделано

- **Объединённый запуск** — Django отдаёт собранный React и API на порту 8000
- **Дизайн** — шрифты DM Sans, JetBrains Mono, градиентный фон
- **API** — единый axios-клиент с JWT, редирект на логин при 401
- **Навигация** — Sidebar с актуальными маршрутами
- **Логин** — форма подключена к `/api/auth/login/`
- **Тестовые данные** — команда `seed_data` создаёт курсы, тесты, объявления
