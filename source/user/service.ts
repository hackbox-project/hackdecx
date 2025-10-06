import { User, IUser } from "./model";

export class UserService {

    public static CreateUser = async (userData: IUser): Promise<IUser> => {
        return await new User(userData).save();
    };
    
    public static GetUsers = async (): Promise<IUser[]> => {
        return await User.find();
    };
    
    public static GetUserById = async (userId: string): Promise<IUser | null> => {
        return await User.findById(userId);
    };
    
    public static UpdateUser = async (userId: string, userData: IUser): Promise<IUser | null> => {
        return await User.findByIdAndUpdate(userId, userData, { new: true });
    };
    
    public static DeleteUser = async (userId: string): Promise<IUser | null> => {
        return await User.findByIdAndDelete(userId);
    };

}