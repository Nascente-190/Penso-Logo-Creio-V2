// src/components/FlipbookEffect.jsx
import React, { useState, useRef, useEffect } from 'react';
import './FlipbookEffect.css';

const FlipbookEffect = ({ children, onNext, onPrev, currentPage }) => {
  const [isTurning, setIsTurning] = useState(false);
  const [direction, setDirection] = useState(null);
  const flipRef = useRef(null);
  const pageTurnTimeout = useRef(null);

  const handlePageTurn = (dir) => {
    if (isTurning || !dir) return;
    
    setIsTurning(true);
    setDirection(dir);
    
    if (flipRef.current) {
      flipRef.current.classList.add('page-turning');
      flipRef.current.classList.add(dir === 'next' ? 'turn-next' : 'turn-prev');
    }
    
    pageTurnTimeout.current = setTimeout(() => {
      if (dir === 'next' && onNext) onNext();
      if (dir === 'prev' && onPrev) onPrev();
      
      setTimeout(() => {
        if (flipRef.current) {
          flipRef.current.classList.remove('page-turning', 'turn-next', 'turn-prev');
        }
        setIsTurning(false);
        setDirection(null);
      }, 300);
    }, 400);
  };

  useEffect(() => {
    return () => {
      if (pageTurnTimeout.current) {
        clearTimeout(pageTurnTimeout.current);
      }
    };
  }, []);

  return (
    <div className="flipbook-container">
      <div 
        ref={flipRef}
        className={`flipbook-page ${isTurning ? 'turning' : ''} ${direction || ''}`}
        data-direction={direction}
      >
        <div className="page page-front">
          <div className="page-content">
            {children}
          </div>
        </div>
        
        <div className="page page-back">
          <div className="page-content">
            {children}
          </div>
        </div>
        
        <div className="page-shadow"></div>
      </div>
      
      <div className="flipbook-controls">
        <button 
          className="flip-control prev-button"
          onClick={() => handlePageTurn('prev')}
          disabled={isTurning}
          aria-label="Página anterior"
        >
          <svg viewBox="0 0 24 24" width="28" height="28">
            <path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z" fill="currentColor"/>
          </svg>
        </button>
        
        <button 
          className="flip-control next-button"
          onClick={() => handlePageTurn('next')}
          disabled={isTurning}
          aria-label="Próxima página"
        >
          <svg viewBox="0 0 24 24" width="28" height="28">
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" fill="currentColor"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default FlipbookEffect;