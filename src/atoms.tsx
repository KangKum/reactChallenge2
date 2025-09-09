import { atom } from "jotai";

export const Categories: { [key: string]: string } = {
  TO_DO: "TO_DO",
  DOING: "DOING",
  DONE: "DONE",
};

export interface IToDo {
  text: string;
  category: (typeof Categories)[keyof typeof Categories];
  id: number;
}
export const toDoState = atom<IToDo[]>([]);
export const categoryState = atom<(typeof Categories)[keyof typeof Categories]>("TO_DO");

export const customToDoState = atom((get) => {
  const toDos = get(toDoState);
  const category = get(categoryState);
  return toDos.filter((toDo) => toDo.category === category);
});
