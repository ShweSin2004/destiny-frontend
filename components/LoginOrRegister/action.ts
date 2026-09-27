"use server";
import { actionHandlerFor } from "@/utils/actionHandler";
import { loginApi } from "@/api/login";

export const login = actionHandlerFor(loginApi.login)
