const db = require('../index');
module.exports = {
    getAllProducts: async (req, res) => {
        try {
            const products = await db.Products.findAll();
            res.json(products);
        } catch (error) {
            console.error('Error fetching products:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    getProductByName: async (req, res) => {
        try {
            const { name } = req.query; 
            const product = await db.Products.findOne({ where: { name } });
            res.json(product);
        } catch (error) {
            console.error('Error fetching product by name:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },
    createProduct: async (req, res) => {

        try {
            const newProduct = await db.Products.create(req.body);
            res.status(201).json(newProduct);
        } catch (error) {
          
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },
    updateProduct: async (req, res) => {
        const { id } = req.params;

        try {
            const updated= await db.Products.update(req.body, {
                where: { id }
            });
           res.status(200).json({ message: 'Product updated successfully' });
        } catch (error) {
            console.error('Error updating product:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },
    deleteProduct: async (req, res) => {
        const { id } = req.params;  
        try {
            const deleted = await db.Products.destroy({
                where: { id }
            });
            res.status(200).json({ message: 'Product deleted successfully' });
        } catch (error) {
            console.error('Error deleting product:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },
}
