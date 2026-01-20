import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  name: {type: String, required: true},
  phone: {type: Number, required: true},
  email: {type: String, required: true, unique: true},
  address: {type: String, required: true}
})

const CustomerModel = mongoose.models.customer || mongoose.model("customer", customerSchema)

export default CustomerModel;