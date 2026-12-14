# QA Automation Challenge

## Descripción
Proyecto de automatización de pruebas E2E y API desarrollado con Cypress y JavaScript como parte del desafío técnico de QA.

## Tecnologías utilizadas
- JavaScript
- Node.js
- Cypress
- Git y GitHub

## Estructura del proyecto

```
BairesDev-QA-Automation/
├── cypress/
│   ├── e2e/
│   │   ├── ecommerce/
│   │   │   └── compra.cy.js
│   │   └── api/
│   │       └── petstore.cy.js
│   ├── fixtures/
│   │   └── pet.json
│   └── support/
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Ejercicio 1: Pruebas E2E - SauceDemo

**Sitio:** https://www.saucedemo.com/

Se automatizó el flujo de compra de dos productos.

Casos y validaciones:
1. Inicio de sesión con credenciales válidas.
2. Selección de dos productos.
3. Validación de los productos en el carrito.
4. Ingreso de datos del cliente.
5. Validación del subtotal de compra.
6. Finalización del pedido.
7. Validación del mensaje de confirmación.

**Resultado:** 1 prueba ejecutada correctamente.

## Ejercicio 2: Pruebas API - PetStore

**API:** https://petstore.swagger.io/v2

Se automatizaron las siguientes operaciones:

| Método | Operación | Validación |
| POST | Crear mascota | Código 200 y datos registrados |
| GET | Consultar por ID | Código 200 y datos correctos |
| PUT | Actualizar mascota | Código 200, nombre y estado actualizados |
| GET | Buscar por estado | Código 200 y mascota encontrada con estado sold |

**Resultado:** 1 prueba ejecutada correctamente, con cuatro operaciones API verificadas.

## Instalación y ejecución

Requisitos: Node.js y npm instalados.

Instalar dependencias:

```bash
npm install
```

Abrir Cypress:

```bash
npm run cy:open
```

Ejecutar pruebas E2E:

```bash
npm run cy:run:e2e
```

Ejecutar pruebas API:

```bash
npm run cy:run:api
```

Ejecutar todas las pruebas:

```bash
npm run cy:run
```

## Conclusión

Se implementaron pruebas automatizadas E2E y API utilizando Cypress, verificando flujos funcionales, respuestas HTTP, datos y resultados esperados.