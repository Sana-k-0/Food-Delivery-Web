import { connectDB } from "../../db/connectDB";
import User, { IUser } from "../../models/User";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

interface SignupRequestBody {
  name: string;
  email: string;
  password: string;
}

export async function POST(
  req: NextRequest
): Promise<NextResponse> {
  try {
    await connectDB();

    const body: SignupRequestBody = await req.json();

    const { name, email, password } = body;

    const existingUser: IUser | null = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        {
          message: "User already exists",
        },
        {
          status: 400,
        }
      );
    }

    const hashedPassword: string = await bcrypt.hash(password, 10);

    const newUser: IUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return NextResponse.json(
      {
        message: "Signup successful",
        user: newUser,
      },
      {
        status: 201,
      }
    );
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