import axios from "axios";

class ProductService {

    static getAllProduct = () => axios.get('/products')
    static getSingle = () => axios.get('/products/1')
}
 export default ProductService;