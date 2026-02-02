import React, { useState } from 'react';

export default function ShareBar({ title, url }) {
    const shareUrl = url || window.location.href;
    const shareTitle = title || 'Penso Logo Creio';
    const [copied, setCopied] = useState(false);

    // 1. WhatsApp
    const handleWhatsApp = () => {
        const link = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareTitle + ' ' + shareUrl)}`;
        window.open(link, '_blank');
    };

    // 2. Twitter / X
    const handleTwitter = () => {
        const link = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`;
        window.open(link, '_blank');
    };

    // 3. Instagram (Lógica Especial: Copiar Link + Abrir App)
    const handleInstagram = async () => {
        try {
            await navigator.clipboard.writeText(`${shareTitle} - ${shareUrl}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 3000);

            // Tenta abrir o instagram (mobile deep link ou site)
            window.location.href = "instagram://story-camera";
            // Fallback (se não abrir app, abre site em nova aba após pequeno delay)
            setTimeout(() => {
                window.open("https://www.instagram.com/", "_blank");
            }, 500);
        } catch (err) {
            console.error("Erro ao copiar", err);
        }
    };

    const btnStyle = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        color: '#fff',
        border: 'none',
        cursor: 'pointer',
        fontSize: '1.2rem',
        transition: 'transform 0.2s',
        boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
            <div style={{ display: 'flex', gap: '15px' }}>

                {/* Instagram */}
                <button
                    onClick={handleInstagram}
                    title="Copiar Link para Instagram"
                    style={{ ...btnStyle, background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                </button>

                {/* Twitter */}
                <button
                    onClick={handleTwitter}
                    title="Compartilhar no Twitter"
                    style={{ ...btnStyle, background: '#000000' }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                </button>

                {/* WhatsApp */}
                <button
                    onClick={handleWhatsApp}
                    title="Compartilhar no WhatsApp"
                    style={{ ...btnStyle, background: '#25D366' }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                    </svg>
                </button>

            </div>

            {/* Feedback visual para o Instagram */}
            {copied && (
                <span style={{
                    color: '#D4AF37',
                    fontSize: '0.8rem',
                    animation: 'fadeIn 0.3s',
                    background: 'rgba(0,0,0,0.8)',
                    padding: '4px 12px',
                    borderRadius: '12px'
                }}>
                    Link copiado! Abra o Instagram
                </span>
            )}
        </div>
    );
}
