import React, { useRef, useEffect, useState } from 'react';
import './FlowingMenu.css';

interface FlowingMenuProps {
  children: React.ReactNode;
  className?: string;
  backgroundColor?: string;
  textColor?: string;
  flowSpeed?: number;
  direction?: 'left' | 'right';
}

const FlowingMenu: React.FC<FlowingMenuProps> = ({
  children,
  className = '',
  backgroundColor = 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
  textColor = '#ffffff',
  flowSpeed = 1,
  direction = 'right'
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => setIsHovered(false);

    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`flowing-menu-container ${className}`}
      style={{
        '--flow-speed': `${flowSpeed}s`,
        '--flow-direction': direction === 'right' ? 'normal' : 'reverse',
        '--background': backgroundColor,
        '--text-color': textColor
      } as React.CSSProperties}
    >
      <div className={`flowing-content ${isHovered ? 'paused' : ''}`}>
        {children}
      </div>
      <div className={`flowing-content ${isHovered ? 'paused' : ''}`}>
        {children}
      </div>
    </div>
  );
};

export default FlowingMenu;
