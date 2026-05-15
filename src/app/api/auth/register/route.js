import { registerUser } from "@/controller/auth.controller.js";

export const POST = async (req) => {
        return await registerUser(req);

}