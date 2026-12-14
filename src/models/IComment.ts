export interface IComment {   // типізація коментів до постів користувача - оголошення та експорт інтерфейсу IComment, що визначає структуру об'єкт IComment
    postId: number,
    id: number,
    name: string,
    email: string,
    body: string
}