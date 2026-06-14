import jwt from "jsonwebtoken";

export const checkAuth = (req, res, next) => {
  const token = (req.headers.authorization || "").replace(/Bearer\s?/, ""); // получаем токен из заголовков, удаляя слово Bearer и пробел, если он есть

  if (token) {
    try {
      const decoded = jwt.verify(token, "secret123"); // проверяем токен на валидность, используя секретный ключ, который был использован при генерации токена

      req.userId = decoded._id; // сохраняем id пользователя в объекте запроса, чтобы потом его использовать в других местах
      next(); // если все ок, то вызываем следующий middleware, который будет обрабатывать запрос дальше
    } catch (error) {
      return res.status(403).json({
        message: "Нет доступа",
      });
    }
  } else {
    return res.status(403).json({
      message: "Нет доступа",
    });
  }
};
