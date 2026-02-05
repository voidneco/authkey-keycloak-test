
'use client'

import React, {createContext, useContext, ReactNode, useState} from "react";
import { useFormik, FormikProps } from "formik";
import { post } from "@/app/lib/Requests";
import keycloak from "@/app/lib/Keycloak";

export interface RegisterFormValues {
    email: string | null;
    username: string | null;
    password: string | null;
    confirmPassword: string | null;
}

export function toRequest(values: RegisterFormValues) {
    return JSON.stringify({
        "email": values.email,
        "username": values.username,
        "password": values.password
    })
}

type RequestStatus = "idle" | "success" | "error";

interface RegisterFormContextType {
    formik: FormikProps<RegisterFormValues>;
    submitStatus: RequestStatus;
    resetStatus: () => void;
}

const RegisterFormContext = createContext<RegisterFormContextType | null>(null);

export const useRegisterForm = () => {
    const context = useContext(RegisterFormContext);
    if (!context) {
        throw new Error("useRegisterForm must be used in a RegisterFormProvider");
    }
    return context;
};

interface RegisterFormProviderProps {
    children: ReactNode;
}

export const RegisterFormProvider = ({ children }: RegisterFormProviderProps) => {
    const [submitStatus, setSubmitStatus] = useState<RequestStatus>("idle");
    const resetStatus = () => setSubmitStatus('idle');
    const formik = useFormik<RegisterFormValues>({
        initialValues: {
            email: '',
            username: '',
            password: '',
            confirmPassword: '',
        },
        onSubmit: async (values) => {
            setSubmitStatus('idle')
            const reqBody = toRequest(values);
            try {
                const response = await post('http://localhost:3001/register', keycloak.token, reqBody);
                if (response.ok) {
                    setSubmitStatus('success');
                } else {
                    setSubmitStatus('error');
                }
            } catch (error) {
                setSubmitStatus('error');
            } finally {
                setTimeout(() => setSubmitStatus('idle'), 1000);
            }
        },
        validate: (values) => {
            const errors: Partial<RegisterFormValues> = {};
            if (!values.email) errors.email = "Wymagane";
            if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email as string)) errors.email = "Niepoprawny adres email";
            if (!values.username) errors.username = "Wymagane";
            if (!values.password) errors.password = "Wymagane";
            if (!values.confirmPassword) errors.confirmPassword = "Wymagane";
            if (values.password !== values.confirmPassword) errors.confirmPassword = "Hasła nie są identyczne";
            return errors;
        }
    });

    return (
        <RegisterFormContext.Provider value={{ formik, submitStatus, resetStatus }}>
            {children}
        </RegisterFormContext.Provider>
    );
};