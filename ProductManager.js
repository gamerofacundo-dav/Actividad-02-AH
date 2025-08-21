const fs = require('fs/promises');

class ProductManager {
    products = [];
    path = 'productsJSON.json';

    constructor(products = []) {
        this.products = products;
    }
    
    // Metodos

     async addProduct(name, type, price, quantity) {
        const id = crypto.randomUUID();
        if(name && type && price && quantity) {
            this.products.push({
                id: id,
                name: name,
                type: type,
                price: price,
                quantity: quantity
            });
            await this.saveProducts();
        } else {
            console.log('Faltan datos del producto. Intentar nuevamente con todos los datos necesarios.');
        }
    }

    async getProducts() {
        const products = await this.readProducts();
        return products;
    }

    async readProducts() {
        try {
            let p = await fs.readFile(this.path);
            p = JSON.parse(p);
            return p;
        } catch (err) {
            console.log('No se pudo acceder a los productos porque: ', err);
        }
    }

     async saveProducts() {
        const productsSt = JSON.stringify(this.products);
        try {
            await fs.writeFile(this.path, productsSt);
        } catch(err) {
            console.log('No se pudo guardar los productos porque: ', err);
        }
    }

    async getProductById(id) {
        const products = await this.readProducts();
        const productFiltered = products.filter(p => p.id === id);

        if (productFiltered) {
            return productFiltered; 
        } else {
            console.error('Not found');
            return {};
        }
    }
}

module.exports = ProductManager;
