import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/services/auth.service";

export const { GET, POST } = toNextJsHandler(auth);
