import React, { useState, useEffect } from 'react';
import type { Product } from '../types';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';
import { MicrophoneIcon } from './icons';

interface AddProductModalProps {
  onClose: () => void;
  onSave: (product: Omit<Product, 'id'>) => void;
}

export default function AddProductModal({ onClose, onSave }: AddProductModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState('');
  const [unit, setUnit] = useState<Product['unit']>('kg');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');

  const {
    isListening: isListeningName,
    toggleListening: toggleListeningName,
    error: nameError,
  } = useVoiceRecognition(setName);

  const {
    isListening: isListeningCategory,
    toggleListening: toggleListeningCategory,
    error: categoryError,
  } = useVoiceRecognition(setCategory);

  const {
    isListening: isListeningStock,
    toggleListening: toggleListeningStock,
    error: stockError,
  } = useVoiceRecognition(setStock);

  const {
    isListening: isListeningPrice,
    toggleListening: toggleListeningPrice,
    error: priceError,
  } = useVoiceRecognition(setPrice);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleSave = () => {
    if (!name || !category || !stock || !price) {
      setError('Please fill in all fields.');
      return;
    }

    onSave({
      name,
      category,
      stock: Number(stock),
      unit,
      price: Number(price),
    });
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-medium text-gray-900">Add New Product</h3>
        <div className="mt-4 space-y-4">
          {error && <p className="text-sm text-red-600">{error}</p>}

          {/* Product Name */}
          <div>
            <label htmlFor="product-name" className="block text-sm font-medium text-gray-700">
              Product Name
            </label>
            <div className="relative mt-1">
              <input
                type="text"
                id="product-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md pr-10"
              />
              <button
                type="button"
                onClick={toggleListeningName}
                className={`absolute inset-y-0 right-0 flex items-center pr-3 ${
                  isListeningName ? 'text-red-500' : 'text-gray-400'
                }`}
                aria-label={isListeningName ? 'Stop dictating name' : 'Dictate product name'}
              >
                <MicrophoneIcon />
              </button>
            </div>
            {nameError && <p className="text-xs text-red-500 mt-1">{nameError}</p>}
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">
              Category
            </label>
            <div className="relative mt-1">
              <input
                type="text"
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md pr-10"
              />
              <button
                type="button"
                onClick={toggleListeningCategory}
                className={`absolute inset-y-0 right-0 flex items-center pr-3 ${
                  isListeningCategory ? 'text-red-500' : 'text-gray-400'
                }`}
                aria-label={isListeningCategory ? 'Stop dictating category' : 'Dictate category'}
              >
                <MicrophoneIcon />
              </button>
            </div>
            {categoryError && <p className="text-xs text-red-500 mt-1">{categoryError}</p>}
          </div>

          {/* Initial Stock */}
          <div>
            <label htmlFor="stock" className="block text-sm font-medium text-gray-700">
              Initial Stock
            </label>
            <div className="relative mt-1">
              <input
                type="number"
                id="stock"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md pr-10"
              />
              <button
                type="button"
                onClick={toggleListeningStock}
                className={`absolute inset-y-0 right-0 flex items-center pr-3 ${
                  isListeningStock ? 'text-red-500' : 'text-gray-400'
                }`}
                aria-label={isListeningStock ? 'Stop dictating stock' : 'Dictate stock quantity'}
              >
                <MicrophoneIcon />
              </button>
            </div>
            {stockError && <p className="text-xs text-red-500 mt-1">{stockError}</p>}
          </div>

          {/* Unit Selection */}
          <div>
            <label htmlFor="unit" className="block text-sm font-medium text-gray-700">
              Unit
            </label>
            <select
              id="unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value as Product['unit'])}
              className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
            >
              <option>kg</option>
              <option>litre</option>
              <option>piece</option>
            </select>
          </div>

          {/* Price */}
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700">
              Price (₹)
            </label>
            <div className="relative mt-1">
              <input
                type="number"
                id="price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md pr-10"
              />
              <button
                type="button"
                onClick={toggleListeningPrice}
                className={`absolute inset-y-0 right-0 flex items-center pr-3 ${
                  isListeningPrice ? 'text-red-500' : 'text-gray-400'
                }`}
                aria-label={isListeningPrice ? 'Stop dictating price' : 'Dictate price'}
              >
                <MicrophoneIcon />
              </button>
            </div>
            {priceError && <p className="text-xs text-red-500 mt-1">{priceError}</p>}
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-6 flex justify-end space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="bg-brand-blue py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-brand-blue/90"
          >
            Save Product
          </button>
        </div>
      </div>
    </div>
  );
}
