import { resendOTP } from "@/controller/auth.controller";

export const POST = async (req) => {
        return await resendOTP(req);

}