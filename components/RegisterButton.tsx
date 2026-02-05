'use client'

import { Button } from "@mui/material";
import { useRouter } from "next/navigation";
import {useKeycloakContext} from "@/components/KeycloakProvider";

export default function RegisterButton() {
    const router = useRouter();
    const {keycloak, authenticated, loading} = useKeycloakContext()
    if (loading) return <div>Loading...</div>;
    if (authenticated) return null;
    return (
        <Button
            variant="contained"
            onClick={() => router.push('/register')}
            color="success"
        >
            Zarejestruj się
        </Button>

    )
}