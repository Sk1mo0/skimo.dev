import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    async redirects() {
        return [
            {
                source: '/',
                destination: '/es', // Redirige la ruta raíz a /es
                permanent: true, // Hace el redireccionamiento permanente
            },
        ];
    },
};

export default nextConfig;
