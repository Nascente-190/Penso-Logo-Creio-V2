// src/components/Loading.jsx
import React from 'react';

export default function Loading() {
  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#010b0a',
      color: '#D4AF37',
    }}>
      {/* Círculo de Ouro Animado */}
      <div className="loader-ring"></div>
      
      <p style={{
        marginTop: '25px',
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '1.4rem',
        letterSpacing: '2px',
        fontWeight: '300',
        fontStyle: 'italic',
        animation: 'pulse 2s infinite ease-in-out'
      }}>
        Preparando o conteúdo...
      </p>

      <style>{`
        .loader-ring {
          width: 50px;
          height: 50px;
          border: 2px solid rgba(212, 175, 55, 0.1);
          border-top: 2px solid #D4AF37;
          border-radius: 50%;
          animation: spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
          box-shadow: 0 0 15px rgba(212, 175, 55, 0.2);
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.5; transform: scale(0.98); }
          50% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}