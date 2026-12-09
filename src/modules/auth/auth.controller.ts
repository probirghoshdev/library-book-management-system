import { AuthService } from "./auth.service";


const register = async (req: any, res: any) => {
  try {
    const user = await AuthService.registerUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
};


const login = async (req: any, res: any) => {
  try {
    const { email, password } = req.body;
    const user = await AuthService.loginUser(email, password);
    res.status(200).json(user);
  }
    catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
};

export const authController = {
  register,
  login,
};
