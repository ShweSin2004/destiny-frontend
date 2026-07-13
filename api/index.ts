import axios from "axios";

export const apiKey = "jujh3hj4k5lbkjh6lh3lkh8lknljhbl0"

const instance = axios.create({
    baseURL: 'http://localhost:1234'
})

export type AccountType = {
    id: number,
    name: string,
    email: string,
    password: string,
    role: string
}
/**
 * Shared types for Destiny Tarot App
 */

export type UserRole = 'USER' | 'ADMIN';

export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  passwordSet: boolean;
  password?: string;
  googleId?: string;
}

export interface Deck {
  id: number;
  name: string;
  description: string;
}

export interface Card {
  id: number;
  deckId: number;
  name: string;
  type: 'MAJOR' | 'MINOR';
  description: string;
  meaningUpright?: string;
  meaningReversed?: string;
}

export interface ReadingRequest {
  id: number;
  userId: number;
  userEmail: string;
  userName: string;
  question: string;
  cardCount: number;
  drawnCards: Card[];
  status: 'PENDING' | 'REPLIED';
  requestedAt: string;
  replyText?: string;
  repliedAt?: string;
}

export interface CommonResponse<T = any> {
  statusCode: number;
  message: string;
  data: T;
  success: boolean;
}

export interface LoginRequest {
  email: string;
  password?: string;
  googleToken?: string;
  isGoogle?: boolean;
  name?: string;
}

export interface ChangeUserInfoRequest {
  name?: string;
  email?: string;
  role?: UserRole;
}

export interface ReadingReplyRequest {
  replyText: string;
}

export interface DeckRequest {
  name: string;
  description: string;
}

export interface CardsRequest {
  deckId: number;
  name: string;
  type: 'MAJOR' | 'MINOR';
  description: string;
  meaningUpright?: string;
  meaningReversed?: string;
}

export interface GetDeckRequest {
  deckId: number;
}

export interface QuestionDrawRequest {
  question: string;
  cardCount: number;
  deckId?: number;
}

export interface ReadingRequestApi {
  question: string;
  cardCount: number;
  drawnCardIds: number[];
}


export default instance;