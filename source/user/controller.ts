import { Request, Response } from "express";
import { UserService } from "./service";

export class UserController {

    public static CreateUser = async (request: Request, response: Response): Promise<void> => {
        try {
            const user = await UserService.CreateUser(request.body);
            response.status(201).json(user);
        } catch (error: any) {
            response.status(500).json({ message: error.message });
        }
    };

    public static GetUsers = async (request: Request, response: Response): Promise<void> => {
        try {
            const users = await UserService.GetUsers();
            response.status(200).json(users);
        } catch (error: any) {
            response.status(500).json({ message: error.message });
        }
    };

    public static GetUserById = async (request: Request, response: Response): Promise<void> => {
        try {
            const user = await UserService.GetUserById(request.params.id);
            if (!user) response.status(404).json({ message: "User not found" });
            else response.status(200).json(user);
        } catch (error: any) {
            response.status(500).json({ message: error.message });
        }
    };

    public static UpdateUser = async (request: Request, response: Response): Promise<void> => {
        try {
            const user = await UserService.UpdateUser(request.params.id, request.body);
            if (!user) response.status(404).json({ message: "User not found" });
            else response.status(200).json(user);
        } catch (error: any) {
            response.status(500).json({ message: error.message });
        }
    };

    public static DeleteUser = async (request: Request, response: Response): Promise<void> => {
        try {
            const user = await UserService.DeleteUser(request.params.id);
            if (!user) response.status(404).json({ message: "User not found" });
            else response.status(200).json({ message: "User deleted" });
        } catch (error: any) {
            response.status(500).json({ message: error.message });
        }
    };

}