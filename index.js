'use strict';

const ProductManager = require('./ProductManager.js');

const p1 = new ProductManager();
console.log(p1);
p1.addProduct('Remera', 'Ropa', 12000, 3);
const test = async function () {
   

    const obtener = await p1.getProducts();
    console.log(obtener);

    await p1.readProducts();
    const pId = p1.getProductById('b7922bfa-4c93-471d-9c8b-1aa3758001ce');
    // Comentar linea 7 para que funcione, ya que sino estaria cambiando el ID por cada carga de archivo index.js y agregar el ID correspondiente. Este es solo un test.
    console.log(pId);
}


test();
