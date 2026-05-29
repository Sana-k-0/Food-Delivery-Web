import { connectDB } from "../../db/connectDB";
import User, { IUser } from "../../models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

interface LoginRequestBody {
  email: string;
  password: string;
}

interface JwtPayload {
  id: string;
  email: string;
}

export async function POST(
  req: NextRequest
): Promise<NextResponse> {
  try {
    await connectDB();

    const body: LoginRequestBody = await req.json();

    const { email, password } = body;

    const user: IUser | null = await User.findOne({ email });

    if (!user) {
      return NextResponse.json(
        {
          message: "Invalid credentials",
        },
        {
          status: 400,
        }
      );
    }

    const isMatch: boolean = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return NextResponse.json(
        {
          message: "Invalid credentials",
        },
        {
          status: 400,
        }
      );
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error("JWT_SECRET is not defined");
    }

    const payload: JwtPayload = {
      id: user._id.toString(),
      email: user.email,
    };

    const token: string = jwt.sign(payload, jwtSecret, {
      expiresIn: "7d",
    });

    const response = NextResponse.json(
      {
        message: "Login successful",
      },
      {
        status: 200,
      }
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}