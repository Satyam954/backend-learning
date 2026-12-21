


import {createRequire} from "node:module"

const require = createRequire(import.meta.url)  // ye line smjnii hai 
// udp transfer  me data loss hota h kya ??

// ---------------cs js module import----------------
const Product =require("./product.cjs")
Product.updateProduct()




//--------- es module import--------------------

import chat,{deleteChat,readMsg} from "./chat.js"


chat()







console.log(import.meta.dirname)
console.log(import.meta.filename)

1.38