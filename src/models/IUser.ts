 export interface IUser {   // типізація користувачів - оголошення та експорт інтерфейсу IUser, що визначає структуру об'єкт IUser
     id: number,
     name: string,
     username: string,
     email: string,
     address: {
         street: string,
         suite: string,
         city: string,
         zipcode: string,
         geo: {
             lat: string,
             lng: string
         }
     },
     phone: string,
     website: string,
     company: {
         name: string,
         catchPhrase: string,
         bs: string
     }
 }