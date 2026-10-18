
export type AccountRole = "USER" | "ADMIN" | "READER";
export type ReadingStatus = "PENDING" | "COMPLETED" | "REJECTED";

export type Card = {
  id: number;
  deckId: number;
  name: string;
  description: string;
  meaning?: string;
  reversed: boolean;
};

export type ReadingRequests = {
  id: number;
  reader: AccountType;
  requestQuestion: string;
  note: string;
  status: ReadingStatus;
  user: AccountType;
};

export type CommonResponse<T> = {
  httpStatusCode: number;
  message: string;
  data: T | null;
  success: boolean;
  systemDateTime: string;
  apiName: string;
};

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
  role?: AccountRole;
}

export interface DeckRequest {
  name: string;
  numOfCards: number;
}

export interface Decks {
  deckName: string;
  id: number;
  category: "TAROT" | "ORACLE";
  numOfCards: number;
}

export type CardsRequest = {
  deckId: number;
  name: string;
  description: string;
  meaning: string;
  reversed: boolean;
  imagePath: string | null;
};

export interface GetDeckRequest {
  deckId: number;
}

export interface QuestionDrawRequest {
  question: string;
  numOfCards: number;
  deckId: number;
  reversed: boolean;
}

export interface MakeReadingRequest {
  question: string;
  readerId: number;
}


export type AccountType = {
  id: number;
  name: string;
  email: string;
  password: string;
  role: AccountRole;
};

export interface AllReadingRequests {
  status: ReadingStatus
}