import { AuthService } from "./auth.service";


const register = async (req: any, res: any) => {
  try {
    const user = await AuthService.registerUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
};


export const authController = {
  register,
};
