## Description

Test application - mobile config provider.

## Project setup (Docker)

To start the project using Docker you need to:
  1. Copy .env.example -> .env
```bash
$ cp .env.example .env
```

  2. Start all Docker containers
```bash
$ npm run dev:all
```

  3. Seed DB with test fixtures
```bash
$ docker-compose exec app npm run seed
```

To remove Docker containers after
```bash
$ npm run down:all
```


## Project setup (Local machine)
  Project can be started outside of Docker container

  1. Copy .env.example -> .env
```bash
$ cp .env.example .env
```
  2. Change DATABASE_HOST and REDIS_HOST to localhost
```code
DATABASE_HOST=localhost
REDIS_HOST=localhost
```

  3. To spin up DB and Redis containers
```bash
$ npm run dev:infra
```

  4. Install dependecies
```bash
$ npm i --legacy-peer-deps
```

  5. Seed DB with test fixtures
```bash
$ npm run seed
```

  6. Run Application
```bash
$ npm run start:dev
```

