import { PostModel } from "../models/Post.js";

export const getAll = async (req, res) => {
  try {
    const posts = await PostModel.find().populate({
      path: "userCreator",
      select: ["fullName", "avatarUrl"],
    });

    res.json(posts);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Не удалось получить статьи",
    });
  }
};

export const getOne = async (req, res) => {
  try {
    const postId = req.params.id; // id статьи, которую мы хотим получить
    const getPost = await PostModel.findOneAndUpdate(
      {
        _id: postId,
      },
      {
        $inc: { viewsCount: 1 },
      },
      {
        returnDocument: "after", // после обновления вернуть актуальный документ
      },
    );
    if (!getPost) {
      // если статья не была найдена
      return res.status(404).json({
        message: "Статья не была найдена",
      });
    }
    res.json(getPost);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Не удалось получить статьи",
    });
  }
};

export const remove = async (req, res) => {
  try {
    const postId = req.params.id; // id статьи, которую мы хотим получить
    const deletePost = await PostModel.findOneAndDelete({
      _id: postId,
    });
    if (!deletePost) {
      // если статья не была найдена
      return res.status(404).json({
        message: "Статья не была найдена",
      });
    } else {
      res.json({
        success: true,
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Не удалось удалить  статьи",
    });
  }
};

export const update = async (req, res) => {
  try {
    const postId = req.params.id; // id статьи, которую мы хотим получить

    await PostModel.updateOne(
      {
        _id: postId,
      },
      {
        title: req.body.title,
        text: req.body.text,
        imageUrl: req.body.imageUrl,
        userCreator: req.userId,
        tags: req.body.tags,
      },
    );
    res.json({
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Не удалось обновить статью",
    });
  }
};
export const create = async (req, res) => {
  try {
    const doc = new PostModel({
      title: req.body.title,
      text: req.body.text,
      imageUrl: req.body.imageUrl,
      tags: req.body.tags,
      userCreator: req.userId,
    });

    const post = await doc.save();
    res.json(post);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Не удалось создать статью",
    });
  }
};
