"use server";
import { accountApi } from "@/api/account-api";
import { deckApi } from "@/api/deck-api";
import { actionHandlerFor } from "@/utils/actionHandler";

export const updateUser = actionHandlerFor(accountApi.changeThisUserInfo, {
  revalidate: "/admin-dashboard",
});

export const getAllCards = actionHandlerFor(deckApi.getCardsById);

export const createDeck = actionHandlerFor(deckApi.createNewDeck);

export const createnewCard = actionHandlerFor(deckApi.createNewCard);
