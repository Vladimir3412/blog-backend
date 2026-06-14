// есть ли в теле запроса какая-то инфа и её валидировать
import { body } from "express-validator";

export const loginValidation = [
  body("email", "Невереный форма почты").isEmail(),
  body("password", "Пароль должен быть не менее 5 символов").isLength({
    min: 5,
  }),
];

export const registerValidation = [
  body("email", "Невереный форма почты").isEmail(),
  body("password", "Пароль должен быть не менее 5 символов").isLength({
    min: 5,
  }),
  body("fullName", "Имя должно быть не менее 3 символов").isLength({ min: 3 }),
  body("avatarUrl", "Неверная форма URL аватара").optional().isURL(),
  // если не придет запрос, ток все ок, ничего страшного, а если и придет, то тогда проверим на ссылку
];

export const postCreateValidation = [
  body("title", "Введите заголовок статьи").isLength({ min: 3 }).isString(),
  body("text", "Введите текст статьи").isLength({ min: 3 }).isString(),
  body("tags", "Неверный формат тэгов (укажите массив)").optional().isString(),
  body("imageUrl", "Неверная ссылка на изображение").optional().isString(),
];
