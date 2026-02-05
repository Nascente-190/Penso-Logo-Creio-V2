import React from 'react';

export default function InstagramShare({ title, text, url }) {
    // Dados do perfil oficial
    const instagramProfile = "https://www.instagram.com/pensologocreio.capelaonascente/";

    const handleShare = async () => {
        // Detecção robusta de dispositivo móvel
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

        // 1. Mobile: Tenta usar a API Nativa (abre o App do Instagram se instalado)
        if (isMobile && navigator.share) {
            try {
                await navigator.share({
                    title: title || 'Penso Logo Creio',
                    text: text || 'Confira este conteúdo edificante:',
                    url: url || window.location.href,
                });
            } catch (error) {
                console.log('Compartilhamento cancelado ou falhou:', error);
            }
        } else {
            // 2. Desktop (ou Mobile sem share api): Abre o perfil do Instagram
            // Isso é melhor no Desktop pois o menu "Compartilhar" do Windows/Linux raramente tem Instagram.
            window.open(instagramProfile, '_blank');
        }
    };

    return (
        <button
            onClick={handleShare}
            className="instagram-share-btn"
            aria-label="Compartilhar no Instagram"
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                color: '#fff',
                padding: '10px 24px',
                borderRadius: '50px',
                border: 'none',
                fontFamily: "'Inter', sans-serif",
                fontWeight: '600',
                fontSize: '0.9rem',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(220, 39, 67, 0.3)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                marginTop: '20px',
                marginBottom: '10px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
            }}
            onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(220, 39, 67, 0.4)';
            }}
            onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(220, 39, 67, 0.3)';
            }}
        >
            <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            <span>Instagram</span>
        </button>
    );
}
