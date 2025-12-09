import React, { useState, FormEvent } from 'react';
import { ModalConfig } from '../types';
import './Modal.css';

interface ModalProps {
  config: ModalConfig;
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (data: Record<string, string>) => void;
}

export const Modal: React.FC<ModalProps> = ({ config, isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
    setFormData({});
    onClose();
  };

  const handleCancel = () => {
    setFormData({});
    onClose();
  };

  const renderField = (field: any) => {
    const commonProps = {
      id: field.name,
      name: field.name,
      required: field.required,
      placeholder: field.placeholder,
      value: formData[field.name] || '',
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        handleInputChange(field.name, e.target.value),
    };

    switch (field.type) {
      case 'textarea':
        return (
          <div key={field.name} className="modal-field">
            <label htmlFor={field.name}>
              {field.label}
              {field.required && <span className="required">*</span>}
            </label>
            <textarea {...commonProps} rows={4} />
          </div>
        );

      case 'select':
        return (
          <div key={field.name} className="modal-field">
            <label htmlFor={field.name}>
              {field.label}
              {field.required && <span className="required">*</span>}
            </label>
            <select {...commonProps}>
              <option value="">Select {field.label}</option>
              {field.options?.map((option: any) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        );

      default:
        return (
          <div key={field.name} className="modal-field">
            <label htmlFor={field.name}>
              {field.label}
              {field.required && <span className="required">*</span>}
            </label>
            <input type={field.type} {...commonProps} />
          </div>
        );
    }
  };

  return (
    <div className="modal-overlay" onClick={handleCancel}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{config.title}</h2>
          <button className="modal-close" onClick={handleCancel}>
            ×
          </button>
        </div>
        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="modal-body">
            {config.fields.map(renderField)}
          </div>
          <div className="modal-footer">
            {config.actions.map((action, index) => {
              if (action.type === 'submit') {
                return (
                  <button
                    key={index}
                    type="submit"
                    className={`modal-action-btn modal-action-${action.variant}`}
                  >
                    {action.label}
                  </button>
                );
              } else {
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={handleCancel}
                    className={`modal-action-btn modal-action-${action.variant}`}
                  >
                    {action.label}
                  </button>
                );
              }
            })}
          </div>
        </form>
      </div>
    </div>
  );
};

