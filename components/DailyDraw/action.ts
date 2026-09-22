'use server'
import { dailyDrawApi } from "@/api/daily-draw";
import { actionHandlerFor } from "@/utils/actionHandler";

export const getDailyDraw = actionHandlerFor(dailyDrawApi.dailydraw)