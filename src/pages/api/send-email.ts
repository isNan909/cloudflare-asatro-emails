import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";

const YOUR_DOMAIN = "hello@bikrima.app";

export const GET: APIRoute = (({ params, request }) => {
  return new Response(
    JSON.stringify({
      message: 'Hello from astro cloudflare endpoint!'
    }),
  );
});

export const POST: APIRoute = async ({ request, params }) => {
  const { to } = (await request.json()) as { to: string };
  try {
    const sendEmail = await env.EMAIL.send({
      to: to,
      from: `${YOUR_DOMAIN}`,
      subject: "Welcome to For Those Who Code YT channel!",
      html: "<h1>Hi!</h1><p>Thanks for checking us out.</p>",
      text: "🙏Please subscribe, like for more video contents lke this.",
    });

    return new Response(
      JSON.stringify({
        message: "Email sent sucessfully!",
        success: true,
        messageId: sendEmail.messageId
      }),
      {
        headers: {
          "Content-Type": "application/json"
        },
        status: 200
      }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({
        error: error.message,
      }),
      {
        headers: {
          "Content-Type": "application/json"
        },
        status: 400
      }
    );
  }
};