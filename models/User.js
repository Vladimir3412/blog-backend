import mongoose from 'mongoose'

  // создаем схему, где описываем все свойства которые могут быть у юзера

const userSchema = new mongoose.Schema({
    // передаем в поле объект если хотим поставить другие свойства
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    passwordHash: {
        type: String,
        required: true
    },
    // если другие свойства не нужны, то сразу тип String
    avatarUrl: String
    }, 
    // при создании пользователя свойство createdAt и updatedAt автоматически создаются
    {
        timestamps: true
    }
)

export const UserModel = mongoose.model('User', userSchema)
// User - название схемы и передаем её саму