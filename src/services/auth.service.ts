import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../utils/app-error";
import { LoginInput } from "../schemas/auth.schema";

export const login = ({ username, password }: LoginInput) => {
    if (username !== env.ADMIN_USERNAME || password !== env.ADMIN_PASSWORD) {
        throw new AppError(401, "Credenciales inválidas");
    }

    const token = jwt.sign({ sub: username }, env.JWT_SECRET, { expiresIn: "1h" });
    return { token };
};
