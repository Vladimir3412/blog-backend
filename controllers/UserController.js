import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { validationResult } from "express-validator";
import { UserModel } from "../models/User.js";

export const register = async (req, res) => {
  try {
    const errors = validationResult(req); // вытащи все ошибки из запроса
    if (!errors.isEmpty()) {
      // если ошибки не пустые, то есть они есть, то ...
      return res.status(400).json(errors.array());
    }

    const password = req.body.password;
    const salt = await bcrypt.genSalt(10); // генерируем соль для пароля, 10 - это сложность, чем больше, тем сложнее взломать пароль, но и тем дольше будет его генерировать
    const hash = await bcrypt.hash(password, salt); // хэшируем пароль с помощью соли

    const user = new UserModel({
      fullName: req.body.fullName,
      email: req.body.email,
      passwordHash: hash,
      avatarUrl: req.body.avatarUrl,
    });

    const saveUser = await user.save();

    const token = jwt.sign(
      {
        _id: user._id,
      },
      "secret123", // секретный ключ для генерации токена, должен быть сложным и храниться в переменных окружения
      {
        expiresIn: "30d", // время жизни токена, 30 дней
      },
    );

    const { passwordHash, ...userData } = saveUser._doc; // достаем все данные из сохраненного пользователя, кроме пароля, так как он не нужен для фронта

    res.json({
      ...userData,
      token,
    });

    console.log(saveUser);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Не удалось зарегистрироваться",
    });
  }
};

export const login = async (req, res) => {
  try {
    const user = await UserModel.findOne({ email: req.body.email }); // найди одного юзера по почте, которая пришла в теле запроса

    if (!user) {
      return res.status(404).json({
        message: "Пользователь не найден", // лучше неверный логин или пароль, чтобы не давать понять, что именно не так
      });
    }

    const isValidPass = await bcrypt.compare(
      req.body.password,
      user._doc.passwordHash,
    ); // сравниваем пароль из тела запроса с хэшем пароля, который хранится в базе данных

    if (!isValidPass) {
      return res.status(400).json({
        message: "Неверный логин или пароль", // лучше неверный логин или пароль, чтобы не давать понять, что именно не так
      });
    }

    const token = jwt.sign(
      {
        _id: user._id,
      },
      "secret123", // секретный ключ для генерации токена, должен быть сложным и храниться в переменных окружения
      {
        expiresIn: "30d", // время жизни токена, 30 дней
      },
    );

    const { passwordHash, ...userData } = user._doc; // достаем все данные из сохраненного пользователя, кроме пароля, так как он не нужен для фронта

    res.json({
      ...userData,
      token,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Не удалось авторизоваться",
    });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await UserModel.findById(req.userId); // найди одного юзера по id, который пришел в теле запроса

    if (!user) {
      return res.status(404).json({
        message: "Пользователь не найден",
      });
    }

    const { passwordHash, ...userData } = user._doc; // достаем все данные из сохраненного пользователя, кроме пароля, так как он не нужен для фронта

    res.json(userData);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Нет доступа",
    });
  }
};
