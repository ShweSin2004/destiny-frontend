import axios from "@/api/index";
import {
  CommonResponse,
  AccountType,
  ReadingRequests,
  DeckRequest,
  Decks,
  Card,
  CardsRequest,
} from "@/api/type";
import { routes } from "./route";

export const deckApi = {
  getAllDecks: () => axios.get<CommonResponse<Decks[]>>(routes.resource),
  createNewDeck: (deck: DeckRequest) =>
    axios.post<CommonResponse<Decks>>(routes.new_deck, deck),
  updateDeck: (id: number, deck: DeckRequest) =>
    axios.put<CommonResponse<Decks>>(routes.update(id), deck),
  getCardsById: (id: number) =>
    axios.get<CommonResponse<Card[]>>(routes.get_by_id(id)),
  createNewCard: (card: CardsRequest) =>
    axios.post<CommonResponse<Card>>(routes.new_card, card),
  filterCards: (id: number, reversed: boolean) =>
    axios.get<CommonResponse<Card[]>>(routes.search(id, reversed)),
};
