import { StaticImageData } from "next/image";

export interface Course {
  id : number
  image:   StaticImageData;
  scope: string;
  title: string;
  by: string;
  weeks: number;
  students: number;
  levels?: string;
  lessons?: number;
  quizzes?: number;
  salary: number;
  discount?: number;
  isFree?: boolean;
  rating?: number
}