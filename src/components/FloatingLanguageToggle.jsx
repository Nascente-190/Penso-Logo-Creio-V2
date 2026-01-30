import React from 'react';
import { useLanguage } from "../hooks/useLanguage.js";

export default function FloatingLanguageToggle() {
    const { language: idioma, toggleLanguage } = useLanguage();

    return (
        <button
            onClick={toggleLanguage}
            style={{
                position: 'fixed',
                top: '50%', // Centered vertically
                right: '0', // Sticked to the right edge
                transform: 'translateY(-50%)',
                zIndex: 9999,
                background: 'rgba(0, 0, 0, 0.6)', // Semi-transparent black
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                borderRight: 'none', // Merge with edge
                borderTopLeftRadius: '12px',
                borderBottomLeftRadius: '12px',
                padding: '12px 8px',
                color: '#D4AF37', // Gold
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '-4px 0 15px rgba(0,0,0,0.5)',
                transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(212, 175, 55, 0.15)';
                e.currentTarget.style.paddingLeft = '16px'; // Slight pop out
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(0, 0, 0, 0.6)';
                e.currentTarget.style.paddingLeft = '8px';
            }}
            title={idioma === 'pt' ? "Switch to English" : "Mudar para Português"}
        >
            <span style={{ fontSize: '1.5rem', lineHeight: 1 }}>
                {idioma === 'pt' ? '🇺🇸' : '🇧🇷'}
            </span>
            <span style={{
                fontSize: '0.7rem',
                fontWeight: 'bold',
                writingMode: 'vertical-rl',
                textOrientation: 'mixed',
                letterSpacing: '1px',
                fontFamily: "'Inter', sans-serif"
            }}>
                {idioma === 'pt' ? 'EN' : 'PT'}
            </span>
        </button>
    );
}
