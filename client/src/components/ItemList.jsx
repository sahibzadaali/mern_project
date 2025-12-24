import React, { useEffect, useState } from 'react';
import { getItems, deleteItem } from '../services/api';
import ItemForm from './ItemForm';

const ItemList = () => {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const fetchItems = async () => {
    try {
      const response = await getItems(page, 9, search); // Limit 9 for grid
      setItems(response.data.items);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching items:', error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [page, search]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteItem(id);
        fetchItems();
      } catch (error) {
        console.error('Error deleting item:', error);
        alert('Failed to delete item');
      }
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleFormSuccess = () => {
    setIsFormOpen(false);
    setEditingItem(null);
    fetchItems();
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Product Inventory</h1>
        <button className="primary" onClick={() => { setEditingItem(null); setIsFormOpen(true); }}>
          + Add New Item
        </button>
      </div>

      {isFormOpen && (
        <div style={{ marginBottom: '2rem' }}>
          <ItemForm 
            item={editingItem} 
            onSuccess={handleFormSuccess} 
            onCancel={() => setIsFormOpen(false)} 
          />
        </div>
      )}

      <div className="search-bar">
        <input 
          placeholder="Search items..." 
          value={search} 
          onChange={(e) => { setSearch(e.target.value); setPage(1); }} 
        />
      </div>

      <div className="grid">
        {items.map((item) => (
          <div key={item.id} className="card">
            <h3>{item.name}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{item.category}</p>
            <p>{item.description}</p>
            <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>
              ${item.price}
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
              <button className="secondary" onClick={() => handleEdit(item)}>Edit</button>
              <button className="danger" onClick={() => handleDelete(item.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No items found.</p>
      )}

      <div className="pagination">
        <button 
          disabled={page === 1} 
          onClick={() => setPage(p => p - 1)}
          className="secondary"
        >
          Previous
        </button>
        <span>Page {page} of {totalPages || 1}</span>
        <button 
          disabled={page === totalPages || totalPages === 0} 
          onClick={() => setPage(p => p + 1)}
          className="secondary"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ItemList;
