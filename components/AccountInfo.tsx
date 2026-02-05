'use client';

import { Avatar, Menu, IconButton, Typography, Box, MenuItem, Divider } from "@mui/material";
import { useState, MouseEvent } from "react";
import {useKeycloakContext} from "@/components/KeycloakProvider";

export default function AccountInfo() {
    const {keycloak, authenticated, loading, logout} = useKeycloakContext()

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const openMenu = Boolean(anchorEl);

    const clickMenu = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    }

    const closeMenu = () => {
        setAnchorEl(null);
    }

    const getDisplayName = () => {
        if(keycloak?.tokenParsed?.realm_access?.roles?.includes("admin")) {
            return keycloak?.tokenParsed?.name
                ? (`${keycloak?.tokenParsed?.given_name} ${keycloak?.tokenParsed?.family_name || ''}`.trim() + " [ADMIN]")
                : (keycloak?.tokenParsed?.name + " [ADMIN]" || "Użytkownik" + " [ADMIN]");
        }

        return keycloak?.tokenParsed?.name
            ? `${keycloak?.tokenParsed?.given_name} ${keycloak?.tokenParsed?.family_name || ''}`.trim()
            : keycloak?.tokenParsed?.name || "Użytkownik";
    };

    if (loading) return (<div>Loading...</div>);
    if (!authenticated) return null;

    if (authenticated) {
        const displayName = getDisplayName();
        return (
            <div>
                <IconButton onClick={clickMenu}>
                    <Avatar alt={displayName} src="">
                        {displayName.charAt(0).toUpperCase()}
                    </Avatar>
                </IconButton>

                <Menu
                    anchorEl={anchorEl}
                    open={openMenu}
                    onClose={closeMenu}
                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                >
                    <Box sx={{ px: 2, py: 1.5, outline: 'none', minWidth: 200 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                            {displayName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {keycloak?.tokenParsed?.email || "Brak emaila"}
                        </Typography>
                    </Box>

                    <Divider />

                    <MenuItem onClick={() => logout()}>
                        Wyloguj się
                    </MenuItem>
                </Menu>
            </div>
        );
    }
}