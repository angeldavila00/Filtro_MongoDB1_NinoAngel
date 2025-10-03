#  Tienda Temática de Anime — Documentación

Este documento describe los pasos para la creación, carga y gestión de una base de datos MongoDB llamada **`anime_store`**, con una colección de productos denominada **`products`**.  

---

##  Estructura del Proyecto

- **Base de datos**: `anime_store`  
- **Colección**: `products`  
- **Fuente inicial de datos**: `data_products_anime`  

---

## Instrucciones Paso a Paso

```js
use anime_store;

db.products.insertMany(
    {
        "sku": "A101",
        "name": "Figura Naruto Uzumaki",
        "category": "Figuras",
        "price": 120000,
        "stock": 10,
        "anime": "Naruto",
        "rating": 4.8,
        "tags": ["coleccionable", "resina", "edición especial"],
        "provider": {
            "name": "OtakuDistribuciones",
            "country": "Japón"
        }
    });

// Agregar a todos los productos las siguientes propiedades:
/**
available: true
origin: "Importado" */

db.products.insertOne(
    {},
    {
        $set: {
            "available": true,
            "origin": "Importado"
        }
    }
);

//Actualizar un dato
//Producto con sku: A034, actualizar stock a 15.
db.products.updateOne(
    { sku: "A034" },
    {
        $set: {
            stock: 15
        }
    }
);
//ETC...
//En el documento .JS encontraras todos los comandos
```

---

## Conclusión

Este flujo garantiza la correcta creación, gestión y administración de la **Tienda Temática de Anime** en MongoDB.  