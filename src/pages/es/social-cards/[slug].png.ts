import { createSocialCardRoute } from "~/views/social-card";

const { getStaticPaths, GET } = createSocialCardRoute("es");

export { getStaticPaths, GET };
