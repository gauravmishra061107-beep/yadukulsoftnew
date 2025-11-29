import React, { useState, useEffect } from 'react';
import type { Conversion } from '../types';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';
import { MicrophoneIcon } from './icons';

interface AddConversionModalProps {
  onClose: () => void;
  onSave: (conversion: Omit<Conversion, 'id'>) => void;
}

export default function AddConversionModal({ onClose, onSave }: AddConversionModalProps) {
  const [sourceMilk, setSourceMilk] = useState<Conversion['sourceMilk']>('Cow Milk');
  const [quantityUsed, setQuantityUsed] = useState('');
  const [productYielded, setProductYielded] = useState('');
  const [yieldQuantity, setYieldQuantity] = useState('');
  const [error, setError] = useState('');

  const { isListening: isListeningQuantity, toggleListening: toggleListeningQuantity, error: quantityError } = useVoiceRecognition(setQuantityUsed);
  const { isListening: isListeningProduct, toggleListening: toggleListeningProduct, error: productError } = useVoiceRecognition(setProductYielded);
  const { isListening: isListeningYield, toggleListening: toggleListeningYield, error: yieldError } = useVoiceRecognition(setYieldQuantity);


  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleSave = () => {
    if (!quantityUsed || !productYielded || !yieldQuantity) {
      setError('Please fill in all fields.');
      return;
    }
    onSave({
      date: new Date().toISOString().split('T')[0], // Set current date
      sourceMilk,
      quantityUsed: Number(quantityUsed),
      productYielded,
      yieldQuantity,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
        <h3 className="text-lg font-medium text-gray-900">Log New Conversion</h3>
        <div className="mt-4 space-y-4">
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div>
            <label htmlFor="source-milk" className="block text-sm font-medium text-gray-700">Source Milk</label>
            <select id="source-milk" value={sourceMilk} onChange={e => setSourceMilk(e.target.value as Conversion['sourceMilk'])} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md">
              <option>Cow Milk</option>
              <option>Buffalo Milk</option>
            </select>
          </div>
          <div>
            <label htmlFor="quantity-used" className="block text-sm font-medium text-gray-700">Quantity Used (Litres)</label>
            <div className="relative mt-1">
              <input type="number" id="quantity-used" value={quantityUsed} onChange={e => setQuantityUsed(e.target.value)} className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md pr-10"/>
              <button type="button" onClick={toggleListeningQuantity} className={`absolute inset-y-0 right-0 flex items-center pr-3 ${isListeningQuantity ? 'text-red-500' : 'text-gray-400'}`}><MicrophoneIcon /></button>
            </div>
            {quantityError && <p className="text-xs text-red-500 mt-1">{quantityError}</p>}
          </div>
           <div>
            <label htmlFor="product-yielded" className="block text-sm font-medium text-gray-700">Product Yielded</label>
            <div className="relative mt-1">
              <input type="text" id="product-yielded" value={productYielded} onChange={e => setProductYielded(e.target.value)} placeholder="e.g., Paneer" className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md pr-10"/>
              <button type="button" onClick={toggleListeningProduct} className={`absolute inset-y-0 right-0 flex items-center pr-3 ${isListeningProduct ? 'text-red-500' : 'text-gray-400'}`}><MicrophoneIcon /></button>
            </div>
            {productError && <p className="text-xs text-red-500 mt-1">{productError}</p>}
          </div>
           <div>
            <label htmlFor="yield-quantity" className="block text-sm font-medium text-gray-700">Yield Quantity</label>
            <div className="relative mt-1">
              <input type="text" id="yield-quantity" value={yieldQuantity} onChange={e => setYieldQuantity(e.target.value)} placeholder="e.g., 25 kg" className="block w-full shadow-sm sm:text-sm border-gray-300 rounded-md pr-10"/>
              <button type="button" onClick={toggleListeningYield} className={`absolute inset-y-0 right-0 flex items-center pr-3 ${isListeningYield ? 'text-red-500' : 'text-gray-400'}`}><MicrophoneIcon /></button>
            </div>
            {yieldError && <p className="text-xs text-red-500 mt-1">{yieldError}</p>}
          </div>
        </div>
        <div className="mt-6 flex justify-end space-x-3">
          <button type="button" onClick={onClose} className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
          <button type="button" onClick={handleSave} className="bg-brand-blue py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-brand-blue/90">Log Conversion</button>
        </div>
      </div>
    </div>
  );
}