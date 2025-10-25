# Parcial Docker Integrado

## Descripción

Proyecto individual para la asignatura **Implantación de Sistemas**.\
El objetivo fue construir, contenerizar e integrar un servicio Node.js
con una base de datos PostgreSQL utilizando Docker y Docker Compose.\
El proyecto se divide en tres ejercicios:\
1. Servicio base con Dockerfile.\
2. Persistencia con PostgreSQL y volumen.\
3. Integración completa con Docker Compose.

## Ejercicio 1 -- Servicio Base con Dockerfile

Servicio Node.js expuesto en el puerto **3000**, con endpoints `/` y
`/health`.\
El Dockerfile utiliza la imagen base **node:18-alpine**, con buenas
prácticas como `USER node`, uso de `.dockerignore` y capas optimizadas.

**Comandos usados:**

docker build -t parcial-api .
docker run -d -p 3000:3000 parcial-api
curl http://localhost:3000/
curl http://localhost:3000/health
docker ps
docker images parcial-api

## Ejercicio 2 -- Persistencia con PostgreSQL

Se configuró una base de datos PostgreSQL con volumen persistente
llamado **db_data** y las variables de entorno requeridas.\
La persistencia se verificó reiniciando el contenedor y consultando la
tabla creada.

**Comandos usados:**

docker volume create db_data
docker run -d   --name parcial-db   -e POSTGRES_USER=admin   -e POSTGRES_PASSWORD=12345   -e POSTGRES_DB=parcial_db   -v db_data:/var/lib/postgresql/data   -p 5432:5432   postgres:16

docker exec -it parcial-db psql -U admin -d parcial_db
docker restart parcial-db
docker exec -it parcial-db psql -U admin -d parcial_db -c "SELECT * FROM estudiantes;"

## Ejercicio 3 -- Integración con Docker Compose

Se integraron los servicios `api` y `db` en un mismo entorno con red
**app_net**, volumen **db_data**, archivo `.env` y healthcheck
configurado.\
El endpoint `/db-check` valida la conexión entre ambos servicios.

**Comandos usados:**

docker compose up -d --build
docker compose ps
curl http://localhost:3000/
curl http://localhost:3000/health
curl http://localhost:3000/db-check
docker network ls
docker volume ls

