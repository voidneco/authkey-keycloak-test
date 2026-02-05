'use client'

import { Button } from "@mui/material";
import { useKeycloakContext } from "@/components/KeycloakProvider";
import { useRouter } from "next/navigation";

export default function AdminPanel() {
    const {keycloak, authenticated, loading} = useKeycloakContext();
    const router = useRouter();

    const handleClick = () => {
        const isAdmin = keycloak?.tokenParsed?.realm_access?.roles?.includes("admin");
        if (isAdmin) {
            router.push('/admin');
        } else {
            alert('Nie jesteś administratorem lol');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!authenticated) return null;

    return (
        <div>
            <Button
                variant="contained"
                onClick={handleClick}
                sx={{ mt: 2 }}
            >
                Admin Panel
            </Button>
        </div>
    );
}