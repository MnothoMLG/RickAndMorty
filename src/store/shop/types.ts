import { ICartItem, ICharacter, IProduct } from '@constants/types';

export interface GroceriesState {
  products: Array<IProduct>;
  cart: Array<ICartItem>;
}

export interface CharsState extends GroceriesState {
  characterList: Array<ICharacter>;
  favourites: Array<ICharacter>;
  info?: Info;
}

export interface Info {
  count: number;
  pages: number;
  next?: string;
  prev?: string;
}

export interface IFetchResult {
  info: Info;
  results: Array<ICharacter>;
}

export interface IFetchPayload {
  page: number;
  search?: string;
}

export interface IAction<T> {
  type: string;
  payload: T;
}
