export interface Trait {
  label: string;
  percentage: number;
}

export interface CharacterData {
  name: string;
  gender: string;
  age: string;
  mbti: string;
  birthday: string;
  traits: Trait[];
  habits: string[];
  features: string[];
  past: string;
}

export enum Emotion {
  HAPPY = 'happy',
  NEUTRAL = 'neutral',
  STRESSED = 'stressed', // Triangle mode
  HUNGRY = 'hungry'
}