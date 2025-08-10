import Product from "../models/product.module.js";


export const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

export const getProductById = async (req, res) => {
    try{
        const productByID = await Product.findById(req.params.id);
        if(!productByID) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json(productByID);

    }
    catch(error){
        console.error('Error fetching product:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}


export const createProduct = async (req, res) => {

    try{
        const product = await Product.create(req.body);
        return res.status(201).json({ message: 'Product Successfully created' });
    
    }
    catch(error){
        console.error('Error updating product:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

export const updateProductById = async (req, res) => {
    try{
        const product = await Product.findByIdAndUpdate(req.params.id, req.body);
        if(!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
    }
    catch(error){
        console.error('Error updating product:', error);
        res.status(500).json({ message: 'Internal server error' });
    }


}

export const deleteProductByID = async (req, res) => {

    try{
        const product = await Product.findByIdAndDelete(req.params.id);
        if(!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({ message: 'Product deleted successfully' });
    }
    catch(error){
        console.error('Error deleting product:', error);
        res.status(500).json({ message: 'Internal server error' });
    }

}


