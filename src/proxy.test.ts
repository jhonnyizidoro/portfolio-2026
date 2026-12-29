import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import { proxy } from "./proxy";

const redirectOf = (path: string) =>
  proxy(new NextRequest(`https://example.com${path}`)).headers.get("location");

describe("proxy", () => {
  it("redirects a language in the wrong case to its page", () => {
    expect(redirectOf("/pt-BR")).toBe("https://example.com/pt-br");
    expect(redirectOf("/pt-BR/about")).toBe("https://example.com/pt-br/about");
  });

  it("does not redirect a correct language path", () => {
    expect(redirectOf("/pt-br")).toBeNull();
    expect(redirectOf("/en")).toBeNull();
  });

  it("redirects a path without a language to English", () => {
    expect(redirectOf("/")).toBe("https://example.com/en/");
  });
});
