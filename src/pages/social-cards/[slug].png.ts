import { createSocialCardRoute } from "~/views/social-card";

const { getStaticPaths, GET } = createSocialCardRoute("en");

export { getStaticPaths, GET };
