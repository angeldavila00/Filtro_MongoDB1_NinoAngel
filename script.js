use (anime_store);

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

    db.products.insertOne(
        {
            available: true
            
        }
    );

    db.products.insertOne(
        {
            origin: "Importado"
            
        }
    );
    

    //Actualizar un dato
    //Producto con sku: A034, actualizar stock a 15.
    db.products.updateOne(
        { sku:"A034"},
        {
            $set:{
                stock: 15
            }
        }
    );

    //Producto con sku: A018, cambiar el country del provider a "Colombia".

    db.products.updateOne(
        { sku:"A018"},
        {
            $set:{
                provider:{
                name:"ShueishaLatino",
                country:"Colombia"
            }}
        }
    );

    //Producto con sku: A059, agregar un nuevo tag: "oferta".

    db.products.updateOne(
        {sku: "A059"},
        {
            $push:{
                tags: "oferta"
            }
        }
    ); //NO EXISTE EL A059

    //Producto con sku: A012, agregar dos nuevos tags: "nuevo", "popular".

    db.products.updateOne(
        {sku: "A012"},
        {
            $push:{
                tags: {$each: ["popular","nuevo"]}
                
            }
        }
    );

    //Producto con sku: A025, agregar los tags "descuento", "outlet".
    db.products.updateOne(
        {sku: "A025"},
        {
            $push:{
                tags: {$each: ["descuento","outlet"]}
                
            }
        }
    );

    //Producto llamado "Camiseta Goku Ultra Instinct", cambiar el price a 45000.

    db.products.updateOne(
        { "name": "Camiseta Goku Ultra Instinct"},
        {
            $set:{
                "price": 45000,
            }
        }
    );


    //Mostrar los productos de la categoría "Mangas"

    db.products.find({category:"Mangas"});

    //Mostrar los productos que tienen un precio mayor a 50000
    db.products.find(
        {
            price:{
                $gt:50000
            }
        }
    );
   //Mostrar los productos que no son de la categoría "Figuras"
   db.products.find(
    {
        category:{
            $gt: "Figuras"
        }
    }
);
   //Mostrar el sku, name y tags de los productos que tienen calificación mayor a 4.5.
   db.products.find(
    {
        rating:{
            $gt:4.5
        }
    }
);

//Mostrar sku, name, y price de los productos con stock menor a 5.

db.products.find(
    {
        stock:{
            $lt:5
        }
    }
);


//Eliminar el tag "descuento" del producto con sku: A025.

db.products.deleteOne( 
    {sku:"A025"},
    { tags: "descuento" } );