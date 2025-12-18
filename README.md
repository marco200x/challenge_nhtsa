# NHTSA Vehicles Service  
**NestJS + Prisma (PostgreSQL) + GraphQL + XML Ingestion**

This service:

- Fetches and parses **XML data** from the public NHTSA Vehicle API:
  - `getallmakes`
  - `GetVehicleTypesForMakeId/{makeId}`
- Transforms XML responses into a **unified JSON structure**:
  ```json
  [
    {
      "makeId": 440,
      "makeName": "FORD",
      "vehicleTypes": [
        { "typeId": 1, "typeName": "Passenger Car" }
      ]
    }
  ]
  ```
- Persists the transformed data into **PostgreSQL** using Prisma ORM.
- Exposes a **single GraphQL endpoint** (`/graphql`) for querying vehicle makes and their types.
- Follows clean architectural principles.

## Requirements

- Node.js 20+
- Docker (optional)
- PostgreSQL

## Setup

```bash
cp .env.example .env
npm install
npx prisma generate
npm run prisma:migrate
```

## Ingestion

```bash
npm run ingest
```

## Running Server

```bash
npm run start:dev
```

GraphQL Playground:  
`http://localhost:4000/graphql`

## Example Query

```graphql
query {
  makes(filterName: "Trailer") {
    makeId
    makeName
    vehicleTypes {
      typeId
      typeName
    }
  }
}
```

## Docker

```bash
docker-compose up --build
```

## Tests

```bash
npm test
```

## Documentation

`http://localhost:4000/api-docs`