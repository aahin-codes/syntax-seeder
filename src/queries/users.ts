import userModel from "@/models/user"
 

export async function createUser(user: Partial<any>){
    try {
        await userModel.create(user);
    } catch (error: unknown) {
        if (error instanceof Error) throw error
        throw new Error(String(error))
    }
}