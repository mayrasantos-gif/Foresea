'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
    const router = useRouter();

    useEffect(() => {
        // Redireciona para o dashboard externo do Streamlit
        window.location.href = 'https://foresea-dashboard.streamlit.app/';
    }, []);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', color: 'var(--blue-brand)' }}>
            <div className="spinner" style={{ marginBottom: '20px', borderColor: 'var(--border)', borderTopColor: 'var(--cyan)' }}></div>
            <p style={{ fontSize: '1.2rem', fontWeight: 600 }}>Redirecionando para o Dashboard Foresea...</p>
        </div>
    );
}
