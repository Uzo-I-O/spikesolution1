import React from 'react';
import { Card } from '../Card';
import { CardConfig } from '../../types';
import './ListSection.css';

interface ListSectionProps {
  data: {
    title: string;
    items: Array<{ card: CardConfig }>;
  };
  onCardAction?: (action: string) => void;
}

export const ListSection: React.FC<ListSectionProps> = ({ data, onCardAction }) => {
  return (
    <section className="list-section">
      <h2 className="list-section-title">{data.title}</h2>
      <div className="list-section-grid">
        {data.items.map((item, index) => (
          <Card
            key={index}
            config={item.card}
            onAction={onCardAction}
          />
        ))}
      </div>
    </section>
  );
};

