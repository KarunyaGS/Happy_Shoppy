import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getJSON } from '../api';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { ok, data, status } = await getJSON(`/api/products/${id}/`);
        if (ok) {
          setProduct(data);
          setError(null);
        } else {
          setError('Failed to load product details');
        }
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Failed to load product details');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          <h4 className="alert-heading">Error!</h4>
          <p>{error || 'Product not found'}</p>
          <hr />
          <button className="btn btn-primary" onClick={() => navigate('/all-products')}>
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      {/* Simple Product Display */}
      <div className="card shadow-sm">
        <div className="card-body p-5 text-center">
          {/* Product Name */}
          <h2 className="mb-4">{product.pdt_name}</h2>

          {/* Price Only */}
          <h3 className="text-success mb-4">
            ₹{product.pdt_dis_price || product.pdt_mrp}
          </h3>

          {/* Back Button */}
          <button 
            className="btn btn-outline-secondary"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
