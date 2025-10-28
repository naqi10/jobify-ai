import { Webhook } from "svix";
import { headers } from "next/headers";
import { db } from "@/lib/prisma";

export async function POST(req) {
  const payload = await req.text();
  const headersList = headers();

  const svix_id = headersList.get("svix-id");
  const svix_timestamp = headersList.get("svix-timestamp");
  const svix_signature = headersList.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response("Missing Svix headers", { status: 400 });
  }

  const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;

  const wh = new Webhook(webhookSecret);

  let evt;
  try {
    evt = wh.verify(payload, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    });
  } catch (err) {
    console.error("❌ Error verifying webhook:", err);
    return new Response("Invalid signature", { status: 400 });
  }

  const eventType = evt.type;
  const data = evt.data;

  try {
    if (eventType === "user.created") {
      await db.user.create({
        data: {
          clerkUserId: data.id,
          email: data.email_addresses?.[0]?.email_address || "",
          name: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
        },
      });

      console.log("✅ New user added:", data.id);
    }

    if (eventType === "user.updated") {
      await db.user.update({
        where: { clerkUserId: data.id },
        data: {
          email: data.email_addresses?.[0]?.email_address || "",
          name: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
        },
      });

      console.log("🔄 User updated:", data.id);
    }

    if (eventType === "user.deleted") {
      await db.user.delete({
        where: { clerkUserId: data.id },
      });

      console.log("🗑️ User deleted:", data.id);
    }

    return new Response("Webhook received", { status: 200 });
  } catch (err) {
    console.error("❌ Database error in webhook:", err);
    return new Response("Database operation failed", { status: 500 });
  }
}
