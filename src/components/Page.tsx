import React from 'react';
import { PageConfig } from '../types';
import { HeroBanner } from './sections/HeroBanner';
import { ListSection } from './sections/ListSection';
import './Page.css';

interface PageProps {
  config: PageConfig;
  onCardAction?: (action: string) => void;
}

export const Page: React.FC<PageProps> = ({ config, onCardAction }) => {
  const renderSection = (section: any) => {
    switch (section.component) {
      case 'HeroBanner':
        return <HeroBanner key={section.component} data={section.data} />;
      case 'ListSection':
        return (
          <ListSection
            key={section.component}
            data={section.data}
            onCardAction={onCardAction}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">{config.title}</h1>
      </div>
      <div className="page-content">
        {config.sections.map((section, index) => (
          <div key={index}>{renderSection(section)}</div>
        ))}
      </div>
    </div>
  );
};

