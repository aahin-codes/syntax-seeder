
import connectMongo from "@/lib/db/dbConnect";
import sessionModel from "@/models/session";

export async function logoutSession(sessionId: string, userId: string) {
  await connectMongo();
  await sessionModel.deleteOne({ _id: sessionId, userId });
  return { success: true };
}
 
export async function logoutAllSessions(userId: string) {
  await connectMongo();
  await sessionModel.deleteMany({ userId });
  return { success: true };
}