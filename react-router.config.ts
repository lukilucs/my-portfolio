import type { Config } from "@react-router/dev/config";

export default {
  ssr: false, // deploy as static files
  prerender: ["/", "/es"], // emit crawlable HTML for both locales
} satisfies Config;
