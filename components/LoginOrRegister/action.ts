"use server";
import { actionHandlerFor } from "@/utils/actionHandler";
import { loginApi } from "@/api/login";
import { registerApi } from "@/api/register";

export const login = actionHandlerFor(loginApi.login)

export const register = actionHandlerFor(registerApi.register)