import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, designation, requirements } = body;

    // Simple validation
    if (!name || !email || !phone || !company || !designation || !requirements) {
      return NextResponse.json(
        { error: "All fields are required. Please check your submission." },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Validate phone number format (at least 10 digits)
    const phoneRegex = /^\+?[0-9\s-]{10,15}$/;
    if (!phoneRegex.test(phone.replace(/\s+/g, ""))) {
      return NextResponse.json(
        { error: "Please provide a valid phone number (minimum 10 digits)." },
        { status: 400 }
      );
    }

    // Real database persistence to leads.json in the workspace root
    const filePath = path.join(process.cwd(), "leads.json");
    
    let leads = [];
    try {
      const fileData = await fs.readFile(filePath, "utf-8");
      leads = JSON.parse(fileData);
    } catch (e) {
      // File doesn't exist, will be created
    }

    const newLead = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      company,
      designation,
      requirements,
      createdAt: new Date().toISOString(),
    };

    leads.push(newLead);
    
    // Write back updated list
    await fs.writeFile(filePath, JSON.stringify(leads, null, 2), "utf-8");

    // Success response
    return NextResponse.json(
      {
        message: "Enquiry submitted and stored successfully!",
        data: { name, email, company },
      },
      { status: 200 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: "Internal Server Error. Please try again." },
      { status: 500 }
    );
  }
}
