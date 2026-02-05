
'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useKeycloakContext } from "@/components/KeycloakProvider";

export default function Admin() {
    const { keycloak, authenticated, loading } = useKeycloakContext();
    const router = useRouter();

    // useEffect(() => {
    //     if (!loading) {
    //         if (!authenticated) {
    //             router.push("/");
    //             return;
    //         }
    //
    //         const isAdmin = keycloak?.tokenParsed?.realm_access?.roles?.includes("admin");
    //         if (!isAdmin) {
    //             router.push("/");
    //         }
    //     }
    // }, [loading, authenticated, keycloak, router]);

    if (loading) return <div>Loading...</div>;

    if (!authenticated) return <div>nie jestes adminem</div>;

    return (
        <div>cześć admin</div>
    );
}