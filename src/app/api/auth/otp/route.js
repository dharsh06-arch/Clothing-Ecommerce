import { verifyOTP } from "@/controller/auth.controller";

export const POST = async (req) => {
  return await verifyOTP(req);
};
