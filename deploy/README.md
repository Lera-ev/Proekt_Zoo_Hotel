# Материалы по развёртыванию Zoo Hotel

В этой папке хранятся документация и материалы, связанные с развёртыванием и проверкой проекта Zoo Hotel.

## Отдельный репозиторий деплоя

Конфигурация Docker Compose и Nginx вынесена в отдельный репозиторий:

[https://github.com/Lera-ev/Proekt_Zoo_Hotel-deploy](https://github.com/Lera-ev/Proekt_Zoo_Hotel-deploy)

В репозитории деплоя находятся:

- `docker-compose.yml` — запуск приложения и Nginx;
- `nginx/nginx.conf` — настройка обратного прокси и HTTPS;
- `certs/` — локальные SSL-сертификаты;
- `.gitignore` — исключение локальных файлов и сертификатов из Git.