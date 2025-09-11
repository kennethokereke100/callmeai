import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
}

export const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);

// Helper function to normalize phone number (strip non-digits)
function normalizePhoneNumber(phoneNumber: string): string {
  return phoneNumber.replace(/\D/g, "");
}

export async function POST(req: Request) {
  if (req.method !== "POST") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    console.log("Using Supabase URL:", process.env.NEXT_PUBLIC_SUPABASE_URL ? "set" : "undefined");
    console.log('=== Join Waitlist API Started ===');
    
    const { phone_code, phone_number } = await req.json();
    console.log('Request data:', { phone_code, phone_number });

    // Check if required fields are missing
    if (!phone_code || !phone_number) {
      console.log('Validation failed: Missing phone_code or phone_number');
      return NextResponse.json(
        { error: "Phone number required" },
        { status: 400 }
      );
    }

    // Normalize the phone number (strip all non-digits)
    const normalizedPhoneNumber = normalizePhoneNumber(phone_number);
    console.log('Normalized phone number:', normalizedPhoneNumber);

    // Basic validation - phone number should have at least 7 digits (minimum for most countries)
    if (normalizedPhoneNumber.length < 7 || normalizedPhoneNumber.length > 15) {
      console.log('Validation failed: Invalid phone number length');
      return NextResponse.json(
        { error: "Invalid phone number" },
        { status: 400 }
      );
    }

    // Insert into Supabase waitlist table with correct schema
    console.log('Inserting into Supabase...');
    const { data, error } = await supabaseAdmin
      .from("waitlist")
      .insert([{ 
        phone_code,
        phone_number: normalizedPhoneNumber,
        channel: "web"
      }])
      .select();

    if (error) {
      console.error("Supabase insertion error:", error);
      
      // Check for duplicate key violation (PostgreSQL error code 23505)
      if (error.code === "23505") {
        console.log('Duplicate phone number detected');
        return NextResponse.json(
          { error: "You're already on the waitlist!" },
          { status: 409 }
        );
      }
      
      // Log the error and return 500 response
      console.error("Failed to insert into waitlist:", error.message);
      return NextResponse.json(
        { error: "Failed to join waitlist" },
        { status: 500 }
      );
    }

    console.log('Supabase insert successful:', data);
    console.log('=== Join Waitlist API Completed Successfully ===');

    // Return status 200 with success message
    return NextResponse.json({
      success: true,
      message: "✅ Thanks for joining the waitlist! We'll notify you with updates."
    }, { status: 200 });

  } catch (err: any) { // eslint-disable-line @typescript-eslint/no-explicit-any
    console.error("=== Join Waitlist API Error ===");
    console.error("Unexpected error:", err.message);
    return NextResponse.json(
      { error: "Failed to join waitlist" },
      { status: 500 }
    );
  }
}