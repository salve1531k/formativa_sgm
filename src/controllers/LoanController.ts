import connectMongo from "@/services/mongodb";
import Loan from "@/models/Loan";
import Book from "@/models/Book";

export const getLoans = async (overdue?: boolean) => {
    await connectMongo();
    const now = new Date();
    if (overdue) {
        return Loan.find({ dataDevolucao: null, dataPrevistaDevolucao: { $lt: now } }).populate('book').populate('member');
    }
    return Loan.find({}).populate('book').populate('member');
};

export const createLoan = async (bookId: string, memberId: string, dataPrevistaDevolucao: Date) => {
    await connectMongo();
    // check book availability
    const book = await Book.findById(bookId);
    if (!book) throw new Error('Book not found');
    if (book.status !== 'Disponível') throw new Error('Book not available');

    // create loan
    const loan = new Loan({ book: bookId, member: memberId, dataPrevistaDevolucao });
    const saved = await loan.save();

    // update book status
    book.status = 'Emprestado';
    await book.save();

    return saved;
};

export const returnLoan = async (loanId: string) => {
    await connectMongo();
    const loan = await Loan.findById(loanId);
    if (!loan) throw new Error('Loan not found');
    if (loan.dataDevolucao) throw new Error('Loan already returned');

    loan.dataDevolucao = new Date();
    await loan.save();

    // update book status
    const book = await Book.findById(loan.book);
    if (book) {
        book.status = 'Disponível';
        await book.save();
    }

    return loan;
};

const LoanController = { getLoans, createLoan, returnLoan };
export default LoanController;
