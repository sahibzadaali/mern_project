import React, { useState, useEffect } from 'react';
import { createItem, updateItem } from '../services/api';

const ItemForm = ({ item, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
  });

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        description: item.description,
        price: item.price,
        category: item.category,
      });
    } else {
      setFormData({
        name: '',
        description: '',
        price: '',
        category: '',
      });
    }
  }, [item]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (item) {
        await updateItem(item.id, formData);
      } else {
        await createItem(formData);
      }
      onSuccess();
    } catch (error) {
      console.error('Error saving item:', error);
      alert('Failed to save item');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>{item ? 'Edit Item' : 'Add New Item'}</h2>
      <div className="form-group">
        <label>Name</label>
        <input name="name" value={formData.name} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea name="description" value={formData.description} onChange={handleChange} />
      </div>
      <div className="form-group">
        <label>Price</label>
        <input type="number" name="price" value={formData.price} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Category</label>
        <input name="category" value={formData.category} onChange={handleChange} required />
      </div>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        <button type="submit" className="primary">Save</button>
        <button type="button" onClick={onCancel} className="secondary">Cancel</button>
      </div>
    </form>
  );
};

export default ItemForm;
