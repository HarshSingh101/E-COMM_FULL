import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const UpdateProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [updateProduct, setUpdateProduct] = useState({
    id: null,
    name: "",
    description: "",
    brand: "",
    price: "",
    category: "",
    releaseDate: "",
    productAvailable: false,
    stockQuantity: "",
    imageUrl: "",
  });

  
  const [validated, setValidated] = useState(false);
  const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
  

  const baseUrl = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `${baseUrl}/api/product/${id}`
        );

        setProduct(response.data);

        console.log(response.data,'update product response')
          
        setUpdateProduct(response.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [id]);



  const navigate = useNavigate();

 
  const handleSubmit = async (e) => {

    setLoading(true);

    e.preventDefault();

    try {

      await axios.put(
        `${baseUrl}/api/product/${id}`,
        updateProduct,
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      );

      toast.success("Product updated successfully");

      navigate("/");

    } catch (error) {

      console.error("Error updating product:", error);

      toast.error("Failed to update product");

    } finally {

      setLoading(false);

    }
  };
 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdateProduct({
      ...updateProduct,
      [name]: value,
    });
  };

  

  if (!product.id) {
    return (
      <div className="container mt-5 pt-5">
        <div className="d-flex justify-content-center align-items-center" style={{ height: "300px" }}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5 pt-5">
      <div className="row justify-content-center">
        <div className="col-md-10">
          <div className="card shadow">
            <div className="card-body">
              <h2 className="text-center mb-4">Update Product</h2>
              
              <form className="row g-3" noValidate validated={validated.toString()} onSubmit={handleSubmit}>
             

                <div className="col-md-6">
                  <label htmlFor="name" className="form-label fw-bold">
                    Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    className={`form-control ${validated && errors.name ? 'is-invalid' : ''}`}
                    placeholder={product.name}
                    value={updateProduct.name}
                    onChange={handleChange}
                    id="name"
                    required
                  />

                  {errors.name && (
                    <div className="invalid-feedback">{errors.name}</div>
                  )}
                </div>
                
                <div className="col-md-6">
                  <label htmlFor="brand" className="form-label fw-bold">Brand</label>
                  <input
                    type="text"
                    name="brand"
                    className={`form-control ${validated && errors.brand ? 'is-invalid' : ''}`}
                    placeholder={product.brand}
                    value={updateProduct.brand}
                    onChange={handleChange}
                    id="brand"
                    required
                  />
                  {errors.brand && <div className="invalid-feedback">{errors.brand}</div>}
                </div>
                
                <div className="col-12">
                  <label htmlFor="description" className="form-label fw-bold">Description</label>
                  <textarea
                    className={`form-control ${validated && errors.description ? 'is-invalid' : ''}`}
                    placeholder={product.description}
                    value={updateProduct.description}
                    name="description"
                    onChange={handleChange}
                    id="description"
                    rows="3"
                    required
                  />
                  {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                </div>
                
                <div className="col-md-4">
                  <label htmlFor="price" className="form-label fw-bold">Price</label>
                  <div className="input-group">
                    <span className="input-group-text">Rs</span>
                    <input
                      type="number"
                      className={`form-control ${validated && errors.price ? 'is-invalid' : ''}`}
                      onChange={handleChange}
                      value={updateProduct.price}
                      placeholder={product.price}
                      name="price"
                      id="price"
                      min="0.01"
                      step="0.01"
                      required
                    />
                    {errors.price && <div className="invalid-feedback">{errors.price}</div>}
                  </div>
                </div>
                
                <div className="col-md-4">
                  <label htmlFor="category" className="form-label fw-bold">Category</label>
                  <select
                    className={`form-select ${validated && errors.category ? 'is-invalid' : ''}`}
                    value={updateProduct.category}
                    onChange={handleChange}
                    name="category"
                    id="category"
                    required
                  >
                    <option value="">Select category</option>
                    <option value="Laptop">Laptop</option>
                    <option value="Headphone">Headphone</option>
                    <option value="Mobile">Mobile</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Toys">Toys</option>
                    <option value="Fashion">Fashion</option>
                  </select>
                  {errors.category && <div className="invalid-feedback">{errors.category}</div>}
                </div>

                <div className="col-md-4">
                  <label htmlFor="stockQuantity" className="form-label fw-bold">Stock Quantity</label>
                  <input
                    type="number"
                    className={`form-control ${validated && errors.stockQuantity ? 'is-invalid' : ''}`}
                    onChange={handleChange}
                    placeholder={product.stockQuantity}
                    value={updateProduct.stockQuantity}
                    name="stockQuantity"
                    id="stockQuantity"
                    min="0"
                    required
                  />
                  {errors.stockQuantity && <div className="invalid-feedback">{errors.stockQuantity}</div>}
                </div>
                
                <div className="col-md-6">
                  <label htmlFor="releaseDate" className="form-label fw-bold">Release Date</label>
                  <input
                    type="date"
                    className={`form-control ${validated && errors.releaseDate ? 'is-invalid' : ''}`}
                    value={updateProduct.releaseDate ? updateProduct.releaseDate.slice(0,10) : ''}
                    name="releaseDate"
                    onChange={handleChange}
                    id="releaseDate"
                    required
                  />
                  {errors.releaseDate && <div className="invalid-feedback">{errors.releaseDate}</div>}
                </div>

                <div className="col-md-6">
                  <label htmlFor="imageUrl" className="form-label fw-bold">
                    Image URL
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter image URL"
                    value={updateProduct.imageUrl || ""}
                    onChange={handleChange}
                    name="imageUrl"
                    id="imageUrl"
                  />
                </div>
                
                
                <div className="col-12">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="productAvailable"
                      id="productAvailable"
                      checked={updateProduct.productAvailable}
                      onChange={(e) =>
                        setUpdateProduct({ ...updateProduct, productAvailable: e.target.checked })
                      }
                    />
                    <label className="form-check-label" htmlFor="productAvailable">
                      Product Available
                    </label>
                  </div>
                </div>

                <div className="col-12 mt-4">
                  {loading ? (
                    <button
                      className="btn btn-primary"
                      type="button"
                      disabled
                    >
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Updating...
                    </button>
                  ) : (
                    <button type="submit" className="btn btn-primary">
                      Update Product
                    </button>
                  )}
                  <button 
                    type="button" 
                    className="btn btn-outline-secondary ms-2"
                    onClick={() => navigate('/')}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateProduct;