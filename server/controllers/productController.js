import ProductModel from "../models/productModel.js";


export const addProduct = async (req, res) => {
  try {

    const {name, price, stock} = req.body;
    
        if(!name || !price || !stock){
          return res.json({ success: false, message: "All Fields Are Mandatory" });
        }
    
        const newProduct = new ProductModel({
          name, price, stock
        })
    
        const product = await newProduct.save();
    
        return res.json({success: true, message: "Product Added", product});
    
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
}

export const allProducts = async (req, res) => {
  try {

    const allProducts = await ProductModel.find({});

    if(allProducts.length == 0){
      return res.json({success: false, message: "No Products"});
    }
    
    return res.json({success: true, message: "All Products", allProducts});
    
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
}

export const singleProduct = async (req, res) => {
  try {

    const {id} = req.params;

    const singleProduct = await ProductModel.findById(id);

    if(!singleProduct){
      return res.json({success: false, message: "No Products"});
    }
    
    return res.json({success: true, message: "Single Products", singleProduct});
    
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
}

export const editProduct = async (req, res) => {
  try {

    const {id} = req.params;

    const {name, price, stock} = req.body;

    if(!name || !price || !stock){
      return res.json({success: false, messsage: "All Fields Are Mandatory!"})
    }

    const updatedProduct = await ProductModel.findByIdAndUpdate(
      id,
      { name, price, stock },
      { new: true }
    );

    if (!updatedProduct) {
      return res.json({
        success: false,
        message: "Product not found",
      });
    }

    return res.json({
      success: true,
      message: "Product updated successfully",
      customer: updatedProduct,
    });

    
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
}

export const deleteProduct = async (req, res) => {
  try {

    const {id} = req.params;

    const deleteProduct = await ProductModel.findByIdAndDelete(id);

    if(!deleteProduct){
      return res.json({success: false, message: "Product Not Found"});
    }

    return res.json({success: true, message: "Product Deleted", deleteProduct});
    
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
}