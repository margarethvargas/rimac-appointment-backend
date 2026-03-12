# Rimac Appointment Backend

Proyecto de backend para el agendamiento de citas médicas utilizando Serverless Framework y AWS.

## Requisitos

- Node.js v20
- Serverless Framework
- Credenciales de AWS

## Instalación

```bash
npm install
```

## Pruebas Unitarias

```bash
npm test
```

## Despliegue

```bash
npm run deploy
```

## Endpoints Principales

- **POST `/appointment`**: Crea un nuevo agendamiento.
- **GET `/appointment/{insuredId}`**: Lista las citas de un asegurado.
