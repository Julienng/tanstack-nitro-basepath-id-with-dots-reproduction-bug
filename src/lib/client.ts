import { createIsomorphicFn } from "@tanstack/react-start";
import { ServerClient } from "./server-client";
import { BrowserClient } from "./browser-client";

export const getClient = createIsomorphicFn()
  .server(() => {
    return new ServerClient();
  })
  .client(() => {
    return new BrowserClient();
  });
