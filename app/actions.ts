// app/actions.ts
"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function joinWaitlist(formData: FormData) {
  const email = formData.get("email");

  if (!email || typeof email !== "string") {
    return { error: "Invalid email provided." };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: "Waitlist <onboarding@resend.dev>",
      to: "aftabshaikh23@gmail.com", // REPLACE WITH YOUR RESEND SIGNUP EMAIL
      subject: "New Blockdive Pro Waitlist Signup",
      html: `<p>You have a new waitlist signup: <strong>${email}</strong></p>`,
    });

    if (error) {
      return { error: error.message };
    }

    return { success: true };
  } catch (error) {
    return { error: "Internal server error." };
  }
}