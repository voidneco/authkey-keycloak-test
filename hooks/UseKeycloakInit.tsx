import { useEffect, useState } from "react";
import keycloak from "@/app/lib/Keycloak";

let initialized = false;

export function useKeycloakInit() {
    const [authenticated, setAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (initialized) {
            setAuthenticated(keycloak.authenticated || false);
            setLoading(false);
            return;
        }

        keycloak
            .init({onLoad: "check-sso"})
            .then((auth) => {
                initialized = true;
                setAuthenticated(auth);
                setLoading(false);
            })
            .catch(() => {
                initialized = false;
                setAuthenticated(false);
                setLoading(false);
            });
    }, []);
    return { keycloak, authenticated, loading };
}