import { GenerationResponse } from "./api";

export type RootStackParamList = {
  Splash: undefined;
  Home: undefined;
  Generation: {
    imageUri: string;
  };
  Results: {
    sourceUri: string;
    result: GenerationResponse;
  };
};
