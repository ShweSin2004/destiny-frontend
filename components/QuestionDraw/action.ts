'use server'
import { questionDrawApi } from "@/api/question-draw";
import { actionHandlerFor } from "@/utils/actionHandler";

export const getQuestionDraw = actionHandlerFor(questionDrawApi.questionDraw)