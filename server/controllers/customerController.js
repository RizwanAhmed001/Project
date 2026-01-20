import CustomerModel from "../models/customerModel.js";


export const addCustomer = async (req, res) => {
  try {

    const {name, phone, email, address} = req.body;

    if(!name || !email || !phone || !address){
      return res.json({ success: false, message: "All Fields Are Mandatory" });
    }

    const newCustomer = new CustomerModel({
      name, phone, email, address
    })

    const customer = await newCustomer.save();

    return res.json({success: true, message: "Customer Added", customer});
    
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
}

export const allCustomers = async (req, res) => {
  try {

    const allCustomers = await CustomerModel.find({});

    if(allCustomers.length == 0){
      return res.json({success: false, message: "No Customers"});
    }
    
    return res.json({success: true, message: "All Customers", allCustomers});
    
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
}

export const singleCustomer = async (req, res) => {
  try {

    const {id} = req.params;

    const singleCustomer = await CustomerModel.findById(id);

    if(!singleCustomer){
      return res.json({success: false, message: "Customer Not Found"});
    }
    
    return res.json({success: true, message: "Single Customer", singleCustomer});
    
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
}

export const editCustomer = async (req, res) => {
  try {

    const {id} = req.params;

    const {name, phone, email, address} = req.body;

    if(!name || !phone || !email || !address){
      return res.json({success: false, messsage: "All Fields Are Mandatory!"})
    }

    const updatedCustomer = await CustomerModel.findByIdAndUpdate(
      id,
      { name, phone, email, address },
      { new: true }
    );

    if (!updatedCustomer) {
      return res.json({
        success: false,
        message: "Customer not found",
      });
    }

    return res.json({
      success: true,
      message: "Customer updated successfully",
      customer: updatedCustomer,
    });

    
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
}

export const deleteCustomer = async (req, res) => {
  try {

    const {id} = req.params;

    const deleteCustomer = await CustomerModel.findByIdAndDelete(id);

    if(!deleteCustomer){
      return res.json({success: false, message: "Customer Not Found"});
    }

    return res.json({success: true, message: "Customer Deleted", deleteCustomer});
    
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
}

