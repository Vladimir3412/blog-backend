import mongoose from "mongoose";

// создаем схему, где описываем все свойства которые могут быть у юзера

const PostSchema = new mongoose.Schema(
  {
    // передаем в поле объект если хотим поставить другие свойства
    title: {
      type: String,
      required: true,
    },
    text: {
      type: String,
      required: true,
      unique: true,
    },
    tags: {
      type: Array,
      default: [],
    },
    // просмотры статьи, изначально 0, если не передам в запросе, то по умолчанию будет 0
    viewsCount: {
      type: Number,
      default: 0,
    },

    // по айди ссылаемся на модель  юзера
    userCreator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    imageUrl: String,
  },
  // при создании пользователя свойство createdAt и updatedAt автоматически создаются
  {
    timestamps: true,
  },
);

export const PostModel = mongoose.model("Post", PostSchema);
// User - название схемы и передаем её саму
