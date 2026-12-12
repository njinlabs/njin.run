import { afterAll, expect, it } from "bun:test";
import { makeTestApp } from "@njinlabs/njin/testing";
import config from "../config";

// The test app has its own in-memory database and writes no files to S3; the other adapters
// are the site's own.
const app = await makeTestApp({
  ...config,
  adapters: { geo: config.adapters!.geo },
});
afterAll(() => app.close());

it("serves its pages", async () => {
  for (const path of ["/", "/docs", "/docs/operations/configuration"]) {
    expect([path, (await app.get(path)).status]).toEqual([path, 200]);
  }
});

it("takes a visitor's country from Cloudflare", async () => {
  const geo = config.adapters!.geo!;
  const country = (value?: string) =>
    geo.country({
      ip: "8.8.8.8",
      headers: new Headers(value ? { "cf-ipcountry": value } : {}),
    });

  expect(country("ID")).toBe("ID");
  for (const unknown of [undefined, "XX", "T1", ""]) {
    expect(country(unknown)).toBeNull();
  }
});
