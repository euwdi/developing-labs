# 🚀 Лабораторная работа - FullStack приложение

![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

Современное fullstack приложение с микросервисной архитектурой, построенное на NestJS, React и PostgreSQL.

## 📋 Содержание

- [🌟 Особенности](#-особенности)
- [🏗️ Архитектура](#️-архитектура)
- [⚡ Быстрый старт](#-быстрый-старт)
- [🛠️ Установка и запуск](#️-установка-и-запуск)
- [📁 Структура проекта](#-структура-проекта)
- [🔧 Конфигурация](#-конфигурация)
- [🐳 Docker Compose](#-docker-compose)
- [🚀 Производственная сборка](#-производственная-сборка)
- [📝 API Документация](#-api-документация)
- [🧪 Тестирование](#-тестирование)
- [🔍 Отладка](#-отладка)
- [📈 Мониторинг](#-мониторинг)
- [🤝 Вклад в проект](#-вклад-в-проект)
- [📄 Лицензия](#-лицензия)

## 🌟 Особенности

- **🚀 Высокая производительность** - Оптимизированная архитектура
- **🔒 Безопасность** - JWT аутентификация, защита от CSRF
- **📱 Адаптивный дизайн** - Современный UI/UX
- **🧪 Полное покрытие тестами** - Unit и E2E тесты
- **🐳 Docker-ориентированность** - Легкий деплой и масштабирование
- **📊 Мониторинг** - Встроенные метрики и логирование
- **🔄 CI/CD готовность** - Конфигурации для GitHub Actions

## 🏗️ Архитектура

```mermaid
graph TB
    subgraph "Docker Compose"
        FE[Frontend - React]
        BE[Backend - NestJS]
        DB[(PostgreSQL)]
        Cache[(Redis)]
    end
    
    FE -->|API Calls| BE
    BE -->|ORM| DB
    BE -->|Caching| Cache
    
    subgraph "Backend Layers"
        Cont[Контроллеры]
        Serv[Сервисы]
        Repo[Репозитории]
        Ent[Сущности]
    end
    
    Cont --> Serv --> Repo --> Ent --> DB
```

### Технологический стек

| Компонент       | Технология       | Версия    |
|-----------------|------------------|-----------|
| **Backend**     | NestJS           | ^10.0.0   |
| **Frontend**    | React + Vite     | ^18.0.0   |
| **Database**    | PostgreSQL       | 18        |
| **ORM**         | TypeORM          | ^0.3.0    |
| **Контейнеризация** | Docker + Docker Compose | latest |
| **Язык**        | TypeScript       | ^5.0.0    |

## ⚡ Быстрый старт

### Предварительные требования

- [Docker](https://docs.docker.com/get-docker/) (>= 20.10)
- [Docker Compose](https://docs.docker.com/compose/install/) (>= 2.20)
- [Node.js](https://nodejs.org/) (>= 18.0) - только для локальной разработки
- [Git](https://git-scm.com/)

### 🚀 Запуск за 3 шага

```bash
# 1. Клонирование репозитория
git clone <repository-url>
cd lab-project

# 2. Настройка окружения
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# 3. Запуск через Docker Compose
docker-compose up -d
```

Приложение будет доступно:
- 🌐 **Frontend**: http://localhost:3000
- 🔧 **Backend API**: http://localhost:3001/api
- 📊 **PostgreSQL**: localhost:5432
- 📚 **API Docs**: http://localhost:3001/api/docs

## 🛠️ Установка и запуск

### Локальная разработка (без Docker)

```bash
# Установка зависимостей
cd backend && npm install
cd ../frontend && npm install

# Запуск бэкенда
cd backend
npm run start:dev

# В новом терминале - запуск фронтенда
cd frontend
npm run dev

# Инициализация базы данных
npm run db:reset
```

### Разработка с Docker

```bash
# Сборка и запуск всех сервисов
docker-compose up --build

# Только определенные сервисы
docker-compose up backend frontend

# Пересборка с очисткой кэша
docker-compose build --no-cache

# Просмотр логов
docker-compose logs -f backend
```

## 📁 Структура проекта

```
lab-project/
├── 📁 backend/                    # NestJS приложение
│   ├── 📁 src/
│   │   ├── 📁 modules/           # Модули приложения
│   │   ├── 📁 common/            # Общие утилиты
│   │   ├── 📁 config/            # Конфигурации
│   │   ├── 📁 migrations/        # Миграции БД
│   │   └── 📁 seeds/             # Сиды БД
│   ├── Dockerfile                # Production сборка
│   ├── Dockerfile.dev            # Development сборка
│   └── package.json
│
├── 📁 frontend/                  # React приложение
│   ├── 📁 src/
│   │   ├── 📁 components/        # React компоненты
│   │   ├── 📁 pages/             # Страницы приложения
│   │   ├── 📁 hooks/             # Кастомные хуки
│   │   └── 📁 utils/             # Утилиты
│   ├── Dockerfile
│   └── package.json
│
├── 📁 db/                        # Скрипты БД
│   └── init.sql                  # Инициализация БД
│
├── docker-compose.yml            # Основной compose файл
├── docker-compose.override.yml   # Конфигурация разработки
├── docker-compose.prod.yml       # Продакшн конфигурация
└── .env.example                  # Шаблон переменных окружения
```

## 🔧 Конфигурация

### Переменные окружения

Создайте файлы `.env` в папках `backend` и `frontend`:

**backend/.env**
```env
# Server
NODE_ENV=development
BACKEND_PORT=3001

# Database
DB_HOST=postgres
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=secure_password
DB_DATABASE=lab_db

# JWT
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d

# Docker
DOCKER_NETWORK=lab-network
```

**frontend/.env**
```env
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=Lab Application
```

## 🐳 Docker Compose

### Сервисы

| Сервис      | Порт     | Описание                    | Health Check           |
|-------------|----------|-----------------------------|------------------------|
| **backend** | 3001     | NestJS API сервер           | `/api/health`          |
| **frontend**| 3000     | React приложение            | `/`                    |
| **postgres**| 5432     | PostgreSQL база данных      | `pg_isready`           |

### Команды Docker

```bash
# Запуск в фоновом режиме
docker-compose up -d

# Остановка всех сервисов
docker-compose down

# Перезапуск конкретного сервиса
docker-compose restart backend

# Просмотр логов
docker-compose logs -f
docker-compose logs backend --tail=100

# Выполнение команд в контейнере
docker-compose exec backend bash
docker-compose exec postgres psql -U postgres

# Очистка всех Docker ресурсов
docker-compose down -v --rmi all --remove-orphans

# Мониторинг ресурсов
docker-compose stats
```

## 🚀 Производственная сборка

### Docker Compose для продакшна

```bash
# Использование продакшн конфигурации
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d

# Сборка с оптимизациями
docker-compose -f docker-compose.prod.yml build --no-cache
```

### Оптимизация образов

```dockerfile
# Пример multi-stage Dockerfile для продакшна
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM node:22-alpine AS production
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
RUN npm ci --omit=dev --ignore-scripts
USER node
CMD ["node", "dist/main"]
```

## 📝 API Документация

### Swagger UI

После запуска сервера откройте: [http://localhost:3001/api/docs](http://localhost:3001/api/docs)

### Основные эндпоинты

```http
GET    /api/health          # Проверка здоровья сервера
GET    /api/docs            # Swagger документация
GET    /api/metrics         # Метрики приложения

POST   /api/auth/register   # Регистрация
POST   /api/auth/login      # Авторизация
GET    /api/auth/profile    # Профиль пользователя

GET    /api/users           # Список пользователей
GET    /api/users/:id       # Пользователь по ID
PUT    /api/users/:id       # Обновление пользователя
DELETE /api/users/:id       # Удаление пользователя
```

### Пример запроса

```bash
# Регистрация пользователя
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "secure123",
    "name": "John Doe"
  }'

# Получение профиля
curl -X GET http://localhost:3001/api/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🧪 Тестирование

### Запуск тестов

```bash
# В контейнере бэкенда
docker-compose exec backend npm test
docker-compose exec backend npm run test:e2e
docker-compose exec backend npm run test:cov

# Локально
cd backend && npm test
npm run test:watch      # Watch mode
npm run test:debug      # Debug mode
```

### Coverage

```bash
# Генерация отчета покрытия
npm run test:cov

# Открытие HTML отчета
open coverage/index.html
```

### Пример теста

```typescript
// example.spec.ts
describe('UserController', () => {
  let controller: UserController;
  let service: UserService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [UserController],
      providers: [UserService],
    }).compile();

    controller = module.get<UserController>(UserController);
    service = module.get<UserService>(UserService);
  });

  it('should return array of users', async () => {
    const result = ['user1', 'user2'];
    jest.spyOn(service, 'findAll').mockImplementation(() => result);
    
    expect(await controller.findAll()).toBe(result);
  });
});
```

## 🔍 Отладка

### VS Code конфигурация

Создайте `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "attach",
      "name": "Debug Backend",
      "port": 9229,
      "address": "localhost",
      "localRoot": "${workspaceFolder}/backend",
      "remoteRoot": "/app",
      "skipFiles": ["<node_internals>/**"]
    },
    {
      "type": "chrome",
      "request": "launch",
      "name": "Debug Frontend",
      "url": "http://localhost:3000",
      "webRoot": "${workspaceFolder}/frontend"
    }
  ],
  "compounds": [
    {
      "name": "Debug FullStack",
      "configurations": ["Debug Backend", "Debug Frontend"]
    }
  ]
}
```

### Docker отладка

```bash
# Запуск с debug портом
docker-compose -f docker-compose.debug.yml up

# Инспектирование контейнера
docker inspect lab-backend

# Shell в контейнере
docker-compose exec backend sh

# Просмотр процессов
docker-compose exec backend top
```

## 📈 Мониторинг

### Встроенные метрики

```bash
# Prometheus метрики
curl http://localhost:3001/metrics

# Health check
curl http://localhost:3001/api/health

# Статус базы данных
curl http://localhost:3001/api/health/db
```

### Логирование

```bash
# Просмотр логов в реальном времени
docker-compose logs -f --tail=50

# Логи с фильтрацией
docker-compose logs backend | grep "ERROR"

# Экспорт логов
docker-compose logs --no-color > logs.txt

# Очистка логов
docker-compose exec backend npm run logs:clean
```

## 🤝 Вклад в проект

### Workflow разработки

1. **Fork репозитория**
2. **Создайте feature ветку**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Сделайте изменения и добавьте тесты**
4. **Запустите тесты**
   ```bash
   npm test
   docker-compose exec backend npm run test:e2e
   ```
5. **Соблюдайте code style**
   ```bash
   npm run lint
   npm run format
   ```
6. **Создайте Pull Request**

### Code Style

```bash
# Проверка линтером
npm run lint

# Автоисправление
npm run lint:fix

# Форматирование кода
npm run format

# Проверка типов TypeScript
npm run type-check
```

### Git хуки

```bash
# Установка хуков
npm run prepare

# Pre-commit проверки
# - Запуск тестов
# - Проверка линтера
# - Форматирование кода
```

## 📄 Лицензия

Этот проект лицензирован под MIT License - смотрите файл [LICENSE](LICENSE) для деталей.

---

## 🆘 Устранение неполадок

### Распространенные проблемы

**Проблема**: `nest: not found`
```bash
# Решение: Установите nest-cli локально
npm install --save-dev @nestjs/cli
# или используйте npx
npx nest start --watch
```

**Проблема**: PostgreSQL не запускается
```bash
# Решение: Проверьте права на том
docker-compose down -v
sudo chown -R 999:999 ./postgres-data
docker-compose up -d postgres
```

**Проблема**: Port уже используется
```bash
# Решение: Освободите порт или измените конфигурацию
sudo lsof -i :3000
sudo kill -9 <PID>
# или измените порт в .env файле
```

**Проблема**: Ошибки сборки
```bash
# Решение: Очистите кэш и перестройте
docker-compose build --no-cache --pull
docker system prune -a
```

### Полезные команды

```bash
# Проверка статуса всех сервисов
docker-compose ps

# Просмотр используемых ресурсов
docker stats

# Очистка Docker системы
docker system df
docker system prune -a --volumes

# Проверка сети
docker network inspect lab-network

# Резервное копирование базы данных
docker-compose exec postgres pg_dump -U postgres lab_db > backup.sql
```

---

## 📞 Поддержка

Если у вас возникли проблемы:

1. **Проверьте логи**: `docker-compose logs -f`
2. **Проверьте здоровье сервисов**: `docker-compose ps`
3. **Создайте issue** с подробным описанием проблемы
4. **Приложите конфигурацию**: `.env` файлы и версии Docker

**Автор**: Команда разработчиков  
**Версия**: 1.0.0  
**Последнее обновление**: $(date)

---

<div align="center">

### ⭐ Если этот проект помог вам, поставьте звезду на GitHub!

[![GitHub stars](https://img.shields.io/github/stars/username/repo?style=social)](https://github.com/username/repo/stargazers)

</div>