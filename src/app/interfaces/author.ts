import { Book } from "./book";
export interface Author {
    id: string;
    secName: string;
    name: string;
    thirdName?: string;  
    dateOfBirth: Date;
    books: Book[];
}
