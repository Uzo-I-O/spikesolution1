import React, { useState } from 'react';
import { Page } from './components/Page';
import { Modal } from './components/Modal';
import pageConfig from './config/page-config.json';
import modalConfig from './config/modal-config.json';
import { PageConfig, ModalConfig } from './types';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState<keyof typeof pageConfig>('propertyListings');
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [modalData, setModalData] = useState<ModalConfig | null>(null);

  const openModal = (modalKey: keyof typeof modalConfig) => {
    setModalData(modalConfig[modalKey] as ModalConfig);
    setActiveModal(modalKey);
  };

  const handleCardAction = (action: string) => {
    // Determine which modal to show based on action
    if (action.startsWith('enquiry-')) {
      openModal('enquiryModal');
    } else if (action.startsWith('quickView-')) {
      openModal('contactModal');
    } else if (action.startsWith('view-')) {
      console.log('View action:', action);
    } else if (action.startsWith('add-')) {
      console.log('Add to cart action:', action);
    } else if (action.startsWith('contact-')) {
      openModal('contactModal');
    }
  };

  const handleModalSubmit = (data: Record<string, string>) => {
    console.log('Form submitted:', data);
    // Here you would typically send data to an API
    alert(`Form submitted successfully!\n\n${JSON.stringify(data, null, 2)}`);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
    setModalData(null);
  };

  const currentPageConfig = pageConfig[currentPage] as PageConfig;

  return (
    <div className="app">
      <nav className="app-nav">
        <div className="nav-container">
          <h2 className="nav-logo">Spike Solution</h2>
          <div className="nav-buttons">
            <button
              className={`nav-btn ${currentPage === 'propertyListings' ? 'active' : ''}`}
              onClick={() => setCurrentPage('propertyListings')}
            >
              Property Listings
            </button>
            <button
              className={`nav-btn ${currentPage === 'productCatalog' ? 'active' : ''}`}
              onClick={() => setCurrentPage('productCatalog')}
            >
              Product Catalog
            </button>
            <button
              className="nav-btn"
              onClick={() => openModal('contactModal')}
            >
              Contact Us
            </button>
          </div>
        </div>
      </nav>

      <Page config={currentPageConfig} onCardAction={handleCardAction} />

      {activeModal && modalData && (
        <Modal
          config={modalData}
          isOpen={true}
          onClose={handleCloseModal}
          onSubmit={handleModalSubmit}
        />
      )}
    </div>
  );
}

export default App;

