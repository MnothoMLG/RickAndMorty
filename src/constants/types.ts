export interface ICallBacks {
  onSuccess?: (msg: string) => void;
  onFailure?: (reason: string) => void;
}

export interface IGenericResponse {
  message: string;
}

export enum EToastTypes {
  ERROR = "error",
  SUCCESS = "success",
}

export enum EButtonVariants {
  PRIMARY = "primary",
  SECONDARY = "secondary",
  TERTIARY = "tertiary",
}

export interface ToastConfig {
  type: EToastTypes;
  message: string;
  title?: string;
  description?: string;
  topOffset?: number;
}

export interface IProduct {
  id: number;
  name: string;
  price: number;
  quantity_available?: number;
  rating?: number;
  originalPrice?: number;
  category?: string;
  description?: string;
  image?: string;
  unit?: string;
}

export interface ICartItem {
  product: IProduct;
  quantity: number;
}
