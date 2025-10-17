import connectMongo from "@/services/mongodb";
import Book, { IBook } from "@/models/Book";

export const getBooks = async (search?: string) => {
    await connectMongo();
    if (search) {
        const regex = new RegExp(search, 'i');
        return Book.find({ $or: [{ titulo: regex }, { autor: regex }] });
    }
    return Book.find({});
};

export const createBook = async (data: Partial<IBook>) => {
    await connectMongo();
    const b = new Book(data);
    return b.save();
};

const BookController = {
    getBooks,
    createBook
};

export default BookController;
