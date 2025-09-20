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

export interface Article {
  id: number;
  image: StaticImageData;
  title: string;
  by: string;
  commentsCounter: number;
  category: string;
  subject: string;
  comments: {
    userImage: StaticImageData;
    name: string;
    date: string;
    content: string;
  }[];
  tags: string[];
  date: string;
  desc: string;
}
