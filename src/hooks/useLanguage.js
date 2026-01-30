import { useState, useEffect } from 'react';

// Evento customizado para sincronizar abas/componentes
const LANGUAGE_EVENT = 'language-change';

export function useLanguage() {
    // Inicializa lendo do localStorage ou default 'pt'
    const [language, setLanguage] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('site_language') || 'pt';
        }
        return 'pt';
    });

    useEffect(() => {
        // Função para atualizar state quando evento dispara
        const handleStorageChange = () => {
            const current = localStorage.getItem('site_language') || 'pt';
            setLanguage(current);
        };

        // ⚠️ CRITICAL SINC: The event name must match exactly what is dispatched.
        // Using 'language_change' (underscore) as seen in other components.
        window.addEventListener('language_change', handleStorageChange);
        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('language_change', handleStorageChange);
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    const toggleLanguage = () => {
        const newLang = language === 'pt' ? 'en' : 'pt';
        localStorage.setItem('site_language', newLang);
        setLanguage(newLang);
        // Dispatch with underscore 'language_change'
        window.dispatchEvent(new Event('language_change'));
    };

    return { language, toggleLanguage };
}
