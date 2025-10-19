import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import './AnimatedList.css';

interface AnimatedListProps {
  items: Array<{
    id: string;
    label: string;
    href?: string;
    onClick?: () => void;
  }>;
  className?: string;
  itemClassName?: string;
  animationDuration?: number;
  staggerDelay?: number;
}

const AnimatedList: React.FC<AnimatedListProps> = ({
  items,
  className = '',
  itemClassName = '',
  animationDuration = 300,
  staggerDelay = 50
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  const handleItemClick = (item: any) => {
    if (item.onClick) {
      item.onClick();
    } else if (item.href) {
      navigate(item.href);
    }
    setIsVisible(false);
  };

  return (
    <div
      ref={listRef}
      className={`animated-list-container ${className}`}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      <div
        className={`animated-list ${isVisible ? 'visible' : ''}`}
        style={{
          '--animation-duration': `${animationDuration}ms`,
          '--stagger-delay': `${staggerDelay}ms`
        } as React.CSSProperties}
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            className={`animated-list-item ${itemClassName} ${
              hoveredIndex === index ? 'hovered' : ''
            }`}
            style={{
              '--item-index': index,
              animationDelay: `${index * staggerDelay}ms`
            } as React.CSSProperties}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => handleItemClick(item)}
          >
            <span className="item-label">{item.label}</span>
            <div className="item-indicator"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedList;