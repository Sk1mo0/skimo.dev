'use client';

import type React from 'react';

type ClientLayoutProps = {
    children: React.ReactNode;
    locale: string;
};

export default function ClientLayout({ children }: ClientLayoutProps) {
    return <>{children}</>;
}
