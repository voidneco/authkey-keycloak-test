'use client';

import { KeycloakProvider } from "@/components/KeycloakProvider";

export default function AdminLayout({
                                        children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <KeycloakProvider>
            {children}
        </KeycloakProvider>
    );
}