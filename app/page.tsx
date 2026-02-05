'use client';

import LoginButton from "@/components/LoginButton";
import AccountInfo from "@/components/AccountInfo";
import { KeycloakProvider } from "@/components/KeycloakProvider";
import AdminButton from "@/components/AdminButton";
import RegisterButton from "@/components/RegisterButton";

export default function Home() {
    return (
        <KeycloakProvider>
            <div>
                <AccountInfo />
                <LoginButton />
                <RegisterButton />
                <AdminButton />
            </div>
        </KeycloakProvider>
    );
}