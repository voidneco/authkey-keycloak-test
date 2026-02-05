import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
    url: "http://localhost:7473",
    realm: "test",
    clientId: "test-client-id",
});

export default keycloak;