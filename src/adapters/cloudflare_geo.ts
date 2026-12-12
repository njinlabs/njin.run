import type { GeoAdapter } from "@njinlabs/njin/config";

// The site is behind Cloudflare, which sends the visitor's country with every request ("IP
// Geolocation"), so nothing has to be looked up or kept in memory here. "XX" means Cloudflare
// does not know it, and "T1" (Tor) is not a country.
const cloudflareGeo: GeoAdapter = {
  country: ({ headers }) => {
    const code = headers.get("cf-ipcountry");
    return code && code !== "XX" && /^[A-Z]{2}$/.test(code) ? code : null;
  },
};

export default cloudflareGeo;
