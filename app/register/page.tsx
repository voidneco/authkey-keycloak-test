'use client'

import RegisterForm from "@/components/RegisterForm";
import { RegisterFormProvider } from "@/components/RegisterFormProvider";
import { KeycloakProvider } from "@/components/KeycloakProvider";
import { useKeycloakContext } from "@/components/KeycloakProvider";

export default function RegisterPage() {
    return (
        <KeycloakProvider>
            <RegisterFormProvider>
                <RegisterForm />
            </RegisterFormProvider>
        </KeycloakProvider>
    )
}