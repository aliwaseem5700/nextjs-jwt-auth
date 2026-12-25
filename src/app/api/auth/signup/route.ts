import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, getAuthCookieOptions, signJwt } from "@/lib/auth";
import { hashPassword } from "@/lib/password";
import { createUser, findUserByEmail } from "@/lib/users";
import { hasValidationErrors, validateSignupInput } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name : "";
    const email = typeof body?.email === "string" ? body.email : "";
    const password = typeof body?.password === "string" ? body.password : "";

    const fieldErrors = validateSignupInput({ name, email, password });
    if (hasValidationErrors(fieldErrors)) {
      return NextResponse.json(
        { error: "Please fix the highlighted errors.", fieldErrors },
        { status: 400 }
      );
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      return NextResponse.json(
        {
          error: "An account with this email already exists.",
          fieldErrors: { email: "This email is already registered." },
        },
        { status: 409 }
      );
    }

    const passwordHash = hashPassword(password);
    const user = await createUser({ name, email, passwordHash });

    const token = await signJwt({
      sub: user.id,
      email: user.email,
      name: user.name,
    });

    const response = NextResponse.json(
      {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
      { status: 201 }
    );

    response.cookies.set(AUTH_COOKIE_NAME, token, getAuthCookieOptions());
    return response;
  } catch {
    return NextResponse.json(
      { error: "Unable to create account. Please try again." },
      { status: 500 }
    );
  }
}
