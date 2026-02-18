import { ObjectId } from 'mongodb';

export interface User {
    _id?: ObjectId;
    email: string;
    name: string | null;
    image: string | null;
    googleId: string;
    createdAt: Date;
    updatedAt: Date;
}
