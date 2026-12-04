// Same shape as the other actions (success + status)
export type DemoSignInResult =
  { success: true; status: "success" } | { success: false; status: "error"; message: string };
