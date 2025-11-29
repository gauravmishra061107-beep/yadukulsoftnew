import React, { useState, useEffect } from 'react';
import type { Delivery, Customer } from '../types';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';
import { MicrophoneIcon } from './icons';

interface UpdateDeliveryModalProps {
  delivery: Delivery;
  customerDetails: Customer;
  onClose: () => void;
  onSave: (delivery: Delivery) => void;
}

export default function UpdateDeliveryModal({
  delivery,
  customerDetails,
  onClose,
  onSave,
}: UpdateDeliveryModalProps) {
  const [status, setStatus] = useState(delivery.status);
  const [reason, setReason] = useState(delivery.reason || '');
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoCaption, setPhotoCaption] = useState(delivery.photoCaption || '');

  const {
    isListening: isListeningReason,
    toggleListening: toggleListeningReason,
  } = useVoiceRecognition((transcript) => {
    setReason((prev) => (prev ? `${prev} ${transcript}` : transcript));
  });

  const {
    isListening: isListeningCaption,
    toggleListening: toggleListeningCaption,
  } = useVoiceRecognition((transcript) => {
    setPhotoCaption((prev) => (prev ? `${prev} ${transcript}` : transcript));
  });

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(e.target.files[0]);
    }
  };

  const handleSave = () => {
    onSave({
      ...delivery,
      status,
      reason,
      photo: photo || delivery.photo,
      photoCaption,
    });
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h3
          id="modal-title"
          className="text-lg font-medium leading-6 text-gray-900"
        >
          Update Delivery: {delivery.orderId}
        </h3>

        {/* ✅ Customer Info */}
        <div className="mt-2 text-sm text-gray-600 space-y-1">
          <p><strong>Customer:</strong> {customerDetails.name}</p>
          <p><strong>Address:</strong> Sector {customerDetails.address.sector}, Block {customerDetails.address.block}, House {customerDetails.address.houseNumber}</p>
          {customerDetails.phone && <p><strong>Phone:</strong> {customerDetails.phone}</p>}
        </div>

        <div className="mt-4 space-y-4">
          {/* Status dropdown */}
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700">
              Status
            </label>
            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value as Delivery['status'])}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-light-blue focus:border-brand-light-blue sm:text-sm rounded-md"
            >
              <option>Pending</option>
              <option>Delivered</option>
              <option>Returned</option>
            </select>
          </div>

          {/* Return-specific fields */}
          {status === 'Returned' && (
            <>
              {/* Reason input with voice */}
              <div>
                <label htmlFor="reason" className="block text-sm font-medium text-gray-700">
                  Return Reason
                </label>
                <div className="mt-1 relative">
                  <textarea
                    id="reason"
                    rows={3}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="shadow-sm focus:ring-brand-light-blue focus:border-brand-light-blue block w-full sm:text-sm border-gray-300 rounded-md pr-10"
                    placeholder="e.g., Customer not home..."
                  />
                  <button
                    onClick={toggleListeningReason}
                    className={`absolute bottom-2 right-2 p-1 rounded-full ${
                      isListeningReason
                        ? 'bg-red-100 text-red-500'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    }`}
                    aria-label={isListeningReason ? 'Stop dictating reason' : 'Dictate reason'}
                  >
                    <MicrophoneIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Photo upload */}
              <div>
                <label htmlFor="photo" className="block text-sm font-medium text-gray-700">
                  Upload Photo
                </label>
                <input
                  type="file"
                  id="photo"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-brand-light-blue hover:file:bg-blue-100"
                />
                {photo && (
                  <p className="text-xs text-gray-500 mt-1">Selected: {photo.name}</p>
                )}
              </div>

              {/* Photo caption with voice */}
              <div>
                <label htmlFor="photoCaption" className="block text-sm font-medium text-gray-700">
                  Photo Note / Caption
                </label>
                <div className="mt-1 relative">
                  <input
                    type="text"
                    id="photoCaption"
                    value={photoCaption}
                    onChange={(e) => setPhotoCaption(e.target.value)}
                    className="shadow-sm focus:ring-brand-light-blue focus:border-brand-light-blue block w-full sm:text-sm border-gray-300 rounded-md pr-10"
                    placeholder="e.g., Picture of locked door..."
                  />
                  <button
                    onClick={toggleListeningCaption}
                    className={`absolute inset-y-0 right-0 flex items-center pr-3 ${
                      isListeningCaption
                        ? 'text-red-500'
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                    aria-label={isListeningCaption ? 'Stop dictating caption' : 'Dictate caption'}
                  >
                    <MicrophoneIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </>
          )}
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
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
