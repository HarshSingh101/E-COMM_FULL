import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    brand: "",
    description: "",
    price: "",
    category: "",
    stockQuantity: "",
    releaseDate: "",
    productAvailable: false,
    imageUrl: "",
  });

  const baseUrl = import.meta.env.VITE_BASE_URL;
  const [loading, setLoading] = useState(false);
  const [validated, setValidated] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;
    setProduct({ ...product, [name]: fieldValue });
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  

  const validateForm = () => {
    const newErrors = {};
    if (!product.name.trim()) newErrors.name = "Product name is required";
    if (!product.brand.trim()) newErrors.brand = "Brand is required";
    if (!product.description.trim())
      newErrors.description = "Description is required";
    if (!product.price || parseFloat(product.price) <= 0)
      newErrors.price = "Price must be greater than zero";
    if (!product.category) newErrors.category = "Please select a category";
    if (!product.stockQuantity || parseInt(product.stockQuantity) < 0)
      newErrors.stockQuantity = "Stock quantity cannot be negative";
    if (!product.releaseDate)
      newErrors.releaseDate = "Release date is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitHandler = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setValidated(true);
    if (!validateForm() || !form.checkValidity()) {
      event.stopPropagation();
      return;
    }

    setLoading(true);


    axios.post(`${baseUrl}/api/product`, product)
      .then((response) => {
        toast.success("Product added successfully");
        setProduct({
          name: "",
          brand: "",
          description: "",
          price: "",
          category: "",
          stockQuantity: "",
          releaseDate: "",
          productAvailable: false,
          imageUrl: "",
        });
        setValidated(false);
        setErrors({});
        navigate("/");
      })
      .catch((error) => {
        if (error.response && error.response.data) {
          setErrors(error.response.data);
        } else {
          toast.error("Error adding product");
        }
        setLoading(false);
      });
  };

  return (
    <div className="container mt-5 pt-4">
      <form noValidate onSubmit={submitHandler} className="row g-4">
        <div className="col-md-6">
          <label>Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={product.name}
            onChange={handleInputChange}
          />
          {errors.name && <div className="text-danger">{errors.name}</div>}
        </div>

        <div className="col-md-6">
          <label>Brand</label>
          <input
            type="text"
            name="brand"
            className="form-control"
            value={product.brand}
            onChange={handleInputChange}
          />
          {errors.brand && <div className="text-danger">{errors.brand}</div>}
        </div>

        <div className="col-md-12">
          <label>Description</label>
          <textarea
            name="description"
            className="form-control"
            value={product.description}
            onChange={handleInputChange}
          />
          {errors.description && (
            <div className="text-danger">{errors.description}</div>
          )}
        </div>

        <div className="col-md-4">
          <label>Price</label>
          <input
            type="number"
            name="price"
            className="form-control"
            value={product.price}
            onChange={handleInputChange}
          />
          {errors.price && <div className="text-danger">{errors.price}</div>}
        </div>

        <div className="col-md-4">
          <label>Category</label>
          <select
            className="form-select"
            value={product.category}
            onChange={handleInputChange}
            name="category"
            id="category"
          >
            <option value="">Select category</option>
            <option value="Laptop">Laptop</option>
            <option value="Headphone">Headphone</option>
            <option value="Mobile">Mobile</option>
            <option value="Electronics">Electronics</option>
            <option value="Toys">Toys</option>
            <option value="Fashion">Fashion</option>
          </select>
          {errors.category && (
            <div className="text-danger">{errors.category}</div>
          )}
        </div>

        <div className="col-md-4">
          <label>Stock Quantity</label>
          <input
            type="number"
            name="stockQuantity"
            className="form-control"
            value={product.stockQuantity}
            onChange={handleInputChange}
          />
          {errors.stockQuantity && (
            <div className="text-danger">{errors.stockQuantity}</div>
          )}
        </div>

        <div className="col-md-6">
          <label>Release Date</label>
          <input
            type="date"
            name="releaseDate"
            className="form-control"
            value={product.releaseDate}
            onChange={handleInputChange}
          />
          {errors.releaseDate && (
            <div className="text-danger">{errors.releaseDate}</div>
          )}
        </div>

        <div className="col-md-6 d-flex align-items-center">
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              name="productAvailable"
              checked={product.productAvailable}
              onChange={handleInputChange}
            />
            <label className="form-check-label">Product Available</label>
          </div>
        </div>

        <div className="col-md-12">
          <label>Image URL</label>

          <input
            type="text"
            name="imageUrl"
            className="form-control"
            value={product.imageUrl}
            onChange={handleInputChange}
            placeholder="Enter image URL"
          />
        </div>

        <div className="col-12 text-center">
          <button type="submit" className="btn btn-primary">
            {loading ? "Adding..." : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
