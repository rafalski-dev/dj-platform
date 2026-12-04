import { IS_DEMO_MODE } from "@/constants/demo";
import { CreateEmailOptions, Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY);

// In the demo nothing is sent – anyone could type someone else's address into a form
export async function sendEmail(options: CreateEmailOptions) {
  if (IS_DEMO_MODE) {
    console.log(`[demo] email not sent: ${options.subject}`);
    return { error: null };
  }

  return resend.emails.send(options);
}
