'use client'

import { Button } from "@mui/material";
import { useKeycloakContext } from "@/components/KeycloakProvider";

export default function LoginButton() {
    const {keycloak, authenticated, loading} = useKeycloakContext()
    console.log(keycloak)

    if (loading) return <div>Loading...</div>;
    if (!authenticated) return (
        <div>
             <Button
                 variant="contained"
                 onClick={() => keycloak.login()}
             >
                 Zaloguj się
             </Button>
         </div>
    );

    return (
        <div>{keycloak.token}</div>
    )
}