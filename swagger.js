const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const swaggerDefinition = {
    openapi: '3.0.0',
    info: {
        title: 'API de Inventario',
        version: '1.0.0',
        description: 'Documentación completa de la API — Products, Categories, Brands, Users, Suppliers e Inventory Movements',
    },
    servers: [
        {
            url: 'http://localhost:3000'
        },
    ],
    components: {
        schemas: {
            Product: {
                type: 'object',
                properties: {
                    Id: { type: 'integer', example: 1 },
                    image: { type: 'string', example: 'https://loremflickr.com/640/480' },
                    productName: { type: 'string', example: 'Awesome Concrete Pants' },
                    Price: { type: 'integer', example: 150 },
                    description: { type: 'string', example: 'Descripción del producto' },
                    active: { type: 'boolean', example: true },
                    Stock: { type: 'integer', example: 12 },
                    categoryId: { type: 'integer', example: 1 },
                    brandId: { type: 'integer', example: 1 },
                },
            },
            ProductInput: {
                type: 'object',
                required: ['productName', 'Price', 'description', 'categoryId', 'brandId'],
                properties: {
                    productName: { type: 'string', example: 'Nuevo Producto' },
                    Price: { type: 'integer', example: 250 },
                    description: { type: 'string', example: 'Descripción del producto' },
                    categoryId: { type: 'integer', example: 1 },
                    brandId: { type: 'integer', example: 1 },
                },
            },
            Category: {
                type: 'object',
                properties: {
                    Id: { type: 'integer', example: 1 },
                    categoryName: { type: 'string', example: 'Electronics' },
                    description: { type: 'string', example: 'Dispositivos electrónicos' },
                },
            },
            CategoryInput: {
                type: 'object',
                required: ['categoryName', 'description'],
                properties: {
                    categoryName: { type: 'string', example: 'Electronics' },
                    description: { type: 'string', example: 'Dispositivos electrónicos' },
                },
            },
            Brand: {
                type: 'object',
                properties: {
                    Id: { type: 'integer', example: 1 },
                    brandName: { type: 'string', example: 'Acme Corp' },
                    description: { type: 'string', example: 'Empresa líder' },
                },
            },
            BrandInput: {
                type: 'object',
                required: ['brandName', 'description'],
                properties: {
                    brandName: { type: 'string', example: 'Acme Corp' },
                    description: { type: 'string', example: 'Empresa líder' },
                },
            },
            User: {
                type: 'object',
                properties: {
                    id: { type: 'integer', example: 1 },
                    Name: { type: 'string', example: 'Juan Pérez' },
                    Username: { type: 'string', example: 'juanp' },
                    pass: { type: 'string', example: 'secret123' },
                },
            },
            UserInput: {
                type: 'object',
                required: ['Name', 'Username', 'pass'],
                properties: {
                    Name: { type: 'string', example: 'Juan Pérez' },
                    Username: { type: 'string', example: 'juanp' },
                    pass: { type: 'string', example: 'secret123' },
                },
            },
            Supplier: {
                type: 'object',
                properties: {
                    Id: { type: 'integer', example: 1 },
                    supplierName: { type: 'string', example: 'Proveedor SA' },
                    contactName: { type: 'string', example: 'María López' },
                    phone: { type: 'string', example: '555-1234' },
                    email: { type: 'string', example: 'contacto@proveedor.com' },
                    active: { type: 'boolean', example: true },
                    address: { type: 'string', example: 'Calle Falsa 123, CDMX' },
                },
            },
            SupplierInput: {
                type: 'object',
                required: ['supplierName', 'contactName', 'email'],
                properties: {
                    supplierName: { type: 'string', example: 'Proveedor SA' },
                    contactName: { type: 'string', example: 'María López' },
                    phone: { type: 'string', example: '555-1234' },
                    email: { type: 'string', example: 'contacto@proveedor.com' },
                    active: { type: 'boolean', example: true },
                    address: { type: 'string', example: 'Calle Falsa 123, CDMX' },
                },
            },
            InventoryMovement: {
                type: 'object',
                properties: {
                    Id: { type: 'integer', example: 1 },
                    productId: { type: 'integer', example: 3 },
                    quantity: { type: 'integer', example: 50 },
                    movementType: { type: 'string', enum: ['IN', 'OUT'], example: 'IN' },
                    date: { type: 'string', format: 'date', example: '2026-04-27' },
                    description: { type: 'string', example: 'Reabastecimiento' },
                },
            },
            InventoryMovementInput: {
                type: 'object',
                required: ['productId', 'quantity', 'movementType'],
                properties: {
                    productId: { type: 'integer', example: 3 },
                    quantity: { type: 'integer', example: 50 },
                    movementType: { type: 'string', enum: ['IN', 'OUT'], example: 'IN' },
                    date: { type: 'string', format: 'date', example: '2026-04-27' },
                    description: { type: 'string', example: 'Reabastecimiento' },
                },
            },
        },
    },
};

const options = {
    swaggerDefinition,
    apis: ['./routes/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);

function setupSwagger(app) {
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

module.exports = setupSwagger;
