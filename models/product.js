const mongoose = require('mongoose');

//create schema
const productSchema = new mongoose.Schema({
    productname: {type: String,required: true, },
    price: {type: Number, required: true,  },
    amount: {type: Number,  },
    qty: {type: Number, required: true,  },
    description: { type: String,  },
    category: {type: String, required: true,  },
    status: { type: Boolean, default: true,  },
    created_date: { type: Date, default: Date.now  },
   
});
//calculate total amount
productSchema.pre('save', function () {
    this.amount = this.price * this.qty;
});


//create collection or table into mongodb  
module.exports = mongoose.model('tblproduct', productSchema);
//create model
// const Product = mongoose.model('Product', productSchema);