# Voting API

API REST para un sistema de votaciones con Node.js, TypeScript, Express, TypeORM y PostgreSQL.

## Instalación

```bash
npm install
cp .env.example .env
npm run dev
```

Variables de entorno: `DATABASE_URL`, `JWT_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD` y `PORT` (opcional, 3000 por defecto).

Las tablas se crean solas al iniciar. Para cargar datos de prueba: `npm run seed` (borra los datos existentes).

## Autenticación

Hacer login con el usuario y contraseña del `.env`:

```
POST /api/v1/auth/login
{ "username": "admin", "password": "..." }
```

El token devuelto se envía en el resto de peticiones con el header `Authorization: Bearer <token>`.

## Endpoints

Todas las rutas empiezan por `/api/v1`.

| Método | Ruta                | Descripción                  |
|--------|---------------------|------------------------------|
| POST   | `/voters`           | Registrar votante            |
| GET    | `/voters`           | Listar votantes              |
| GET    | `/voters/:id`       | Obtener votante              |
| DELETE | `/voters/:id`       | Eliminar votante             |
| POST   | `/candidates`       | Registrar candidato          |
| GET    | `/candidates`       | Listar candidatos            |
| GET    | `/candidates/:id`   | Obtener candidato            |
| DELETE | `/candidates/:id`   | Eliminar candidato           |
| POST   | `/votes`            | Emitir voto                  |
| GET    | `/votes`            | Listar votos                 |
| GET    | `/votes/statistics` | Estadísticas de la votación  |

Ejemplos de body:

```
POST /voters      { "name": "Ana", "email": "ana@mail.com" }
POST /candidates  { "name": "Carlos", "party": "Partido Verde" }
POST /votes       { "voter_id": "...", "candidate_id": "..." }
```

### Filtros y paginación

- `GET /voters?name=ana&has_voted=true&page=1&limit=10`
- `GET /candidates?name=carlos&party=verde&page=1&limit=10`

## Ejemplos con curl

```bash
# Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"tu-clave"}'

TOKEN=<token recibido>

# Registrar votante
curl -X POST http://localhost:3000/api/v1/voters \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"name":"Ana Ruiz","email":"ana@mail.com"}'

# Registrar candidato
curl -X POST http://localhost:3000/api/v1/candidates \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"name":"Carlos Pena","party":"Partido Verde"}'

# Emitir voto
curl -X POST http://localhost:3000/api/v1/votes \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"voter_id":"<id del votante>","candidate_id":"<id del candidato>"}'

# Listar votantes que ya votaron
curl "http://localhost:3000/api/v1/voters?has_voted=true&page=1&limit=10" \
  -H "Authorization: Bearer $TOKEN"

# Estadísticas
curl http://localhost:3000/api/v1/votes/statistics \
  -H "Authorization: Bearer $TOKEN"
```

## Estadísticas

![Estadísticas](docs/estadisticas.png)

## Notas

- Un votante no puede registrarse con el mismo nombre de un candidato, ni al revés.
- Cada votante solo puede votar una vez.
- No se puede eliminar un candidato que ya tiene votos.
- Si se elimina un votante que ya votó, su voto se descuenta del candidato.
