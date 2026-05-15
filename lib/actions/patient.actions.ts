"use server"

import { ID, Query } from "node-appwrite"
import { users } from "../appwrite.config"

export const createUser = async (user: CreateUserParams) => {
    try {
        const newUser = await users.create(
            ID.unique(),
            user.email,
            user.phone,
            undefined,
            user.name
        )
        return JSON.parse(JSON.stringify(newUser));
    } catch (error: unknown) {

        if (typeof error === "object" &&
  error !== null &&
  "code" in error &&
  error.code === 409) {
            const existingUsers = await users.list([
                Query.equal("email", user.email),
            ]);

            return existingUsers.users[0];
        }

        throw error;
    }
}

export const getUser = async (userId: string) => {
    try {
        const user = await users.get(userId);
        return JSON.parse(JSON.stringify(user));
    } catch (error) {
        console.log(error);
    }
}