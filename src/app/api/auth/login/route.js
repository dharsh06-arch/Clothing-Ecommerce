import { login } from "@/controller/auth.controller";

export const POST = async (req) => {
      return await login(req);
    
}