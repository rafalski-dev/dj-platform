// Same shape as the other landing actions (CheckDateResult, ContactFormResult)
export type NewsletterResult =
  | { success: true; status: "success" }
  | { success: false; status: "invalid" | "error" | "rateLimited"; message?: string };
