'use client';

import { KeycloakProvider } from "@/components/KeycloakProvider";
import { SnackbarProvider } from "notistack";

export default function RegisterLayout({
                                        children,
                                    }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <SnackbarProvider maxSnack={3}>
            <KeycloakProvider>
                {children}
            </KeycloakProvider>
        </SnackbarProvider>
    );
}