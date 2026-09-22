'use server'
import { readingRequestApi } from "@/api/reading-request";
import { actionHandlerFor } from "@/utils/actionHandler";

export const createReadingRequest = actionHandlerFor(readingRequestApi.readingRequest)