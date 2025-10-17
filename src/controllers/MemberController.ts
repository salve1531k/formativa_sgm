import connectMongo from "@/services/mongodb";
import Member, { IMember } from "@/models/Member";

export const getMembers = async () => {
    await connectMongo();
    return Member.find({});
};

export const createMember = async (data: Partial<IMember>) => {
    await connectMongo();
    const m = new Member(data);
    return m.save();
};

const MemberController = { getMembers, createMember };
export default MemberController;
