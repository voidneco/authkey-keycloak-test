'use client'

import { createContext, useContext, ReactNode } from "react";
import { useKeycloakInit } from "@/hooks/UseKeycloakInit";
import keycloak from "@/app/lib/Keycloak";

type KeycloakContextType = {
    keycloak: typeof keycloak;
    authenticated: boolean;
    loading: boolean;
    logout: () => void;
};

const KeycloakContext = createContext<KeycloakContextType | undefined>(undefined);

export function KeycloakProvider({ children }: Readonly<{ children: ReactNode }>) {
    const { keycloak, authenticated, loading } = useKeycloakInit();

    const logout = () => {
        keycloak.logout({
            redirectUri: window.location.origin,
        });
    };

    return (
        <KeycloakContext.Provider value={{ keycloak, authenticated, loading, logout }}>{children}</KeycloakContext.Provider>
    );
}

export function useKeycloakContext() {
    const context = useContext(KeycloakContext);
    if (!context) {
        throw new Error("useKeycloakContext must be used within a KeycloakProvider");
    }
    return context;
}