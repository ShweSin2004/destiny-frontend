'use server'
import { readingRequestApi } from "@/api/reading-request";
import { actionHandlerFor } from "@/utils/actionHandler";

export const getAllRequests = actionHandlerFor(readingRequestApi.getAllReadingRequestFilter)

export const updateReadingRequest = actionHandlerFor(readingRequestApi.updateReadingRequest)