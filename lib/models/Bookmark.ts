import { ObjectId } from 'mongodb';

export interface Bookmark {
    _id?: ObjectId;
    url: string;
    title: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
}
