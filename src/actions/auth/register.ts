
import bcrypt from "bcryptjs";
import userModel from "@/models/user";
import connectMongo from "@/lib/db/dbConnect";
import type { RegisterInput } from "@/lib/validation/auth";

export async function registerUser(input: RegisterInput) {
  await connectMongo();

  const { username, email, password } = input;

  
  const usernameExists = await userModel.exists({ username: username.toLowerCase() });
  if (usernameExists) {
    return { success: false, errors: { username: ["Username already exists"] } };
  }

 
  const emailExists = await userModel.exists({ email: email.toLowerCase() });
  if (emailExists) {
    return { success: false, errors: { email: ["Email already exists"] } };
  }

  
  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await userModel.create({ username, email, password: hashedPassword });

  return { success: true , message:["Successfully Registration"]};
}