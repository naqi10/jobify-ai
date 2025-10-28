"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { generateAIInsights } from "./dashboard"; // ✅ this function is in actions/dashboard.js

// ✅ FIXED: Moved AI call *outside* transaction to avoid Prisma timeout
export async function updateUser(data) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const existingUser = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!existingUser) throw new Error("User not found");

  try {
    // ✅ Step 1: Check if insights already exist (outside transaction)
    let industryInsight = await db.industryInsight.findUnique({
      where: { industry: data.industry },
    });

    // ✅ Step 2: If not exist, generate using AI before transaction
    let insights = null;
    if (!industryInsight) {
      insights = await generateAIInsights(data.industry); // moved outside transaction
    }

    // ✅ Step 3: Use transaction for DB writes only (fast operations)
    const result = await db.$transaction(async (tx) => {
      // Create insights if needed
      if (!industryInsight && insights) {
        industryInsight = await tx.industryInsight.create({
          data: {
            industry: data.industry,
            ...insights,
            nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
          },
        });
      }

      // Update user info
      const updatedUser = await tx.user.update({
        where: { id: existingUser.id },
        data: {
          industry: data.industry,
          experience: data.experience,
          bio: data.bio,
          skills: data.skills,
        },
      });

      return { updatedUser, industryInsight };
    });

    // ✅ Optional: revalidate dashboard or profile
    // revalidatePath("/dashboard");

    return { success: true, ...result };
  } catch (error) {
    console.error(" Error updating user and industry:", error);
    throw new Error(`Failed to update profile: ${error.message}`);
  }
}

// ✅ Check if user has completed onboarding
export async function getUserOnboardingStatus() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  try {
    let user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    // If user doesn't exist, create it safely
    if (!user) {
      console.warn(" User not found in DB — creating new user record");

      const clerkResponse = await fetch(`https://api.clerk.com/v1/users/${userId}`, {
        headers: {
          Authorization: `Bearer ${process.env.CLERK_SECRET_KEY}`,
        },
      });

      const clerkUser = await clerkResponse.json();

      user = await db.user.upsert({
        where: { clerkUserId: userId },
        update: {
          email: clerkUser.email_addresses?.[0]?.email_address || user?.email || "",
          name: `${clerkUser.first_name || ""} ${clerkUser.last_name || ""}`.trim(),
        },
        create: {
          clerkUserId: userId,
          email: clerkUser.email_addresses?.[0]?.email_address || "",
          name: `${clerkUser.first_name || ""} ${clerkUser.last_name || ""}`.trim(),
        },
      });
    }

    return { isOnboarded: Boolean(user.industry) };
  } catch (error) {
    console.error("Error checking onboarding status:", error);
    throw new Error("Failed to check onboarding status");
  }
}
