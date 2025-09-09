import { useAtom, useAtomValue, useSetAtom } from "jotai";
import CreateToDo from "./CreateToDo";
import { categoryState, customToDoState, toDoState } from "../atoms";
import ToDo from "./ToDo";
import { Categories } from "../atoms";
import { useEffect, useState } from "react";

const ToDoList = () => {
  const [newCat, setNewCat] = useState("");
  const setToDos = useSetAtom(toDoState);
  const toDos = useAtomValue(customToDoState);
  const [category, setCategory] = useAtom(categoryState);
  const onInput = (event: React.FormEvent<HTMLSelectElement>) => {
    setCategory(event.currentTarget.value as any);
  };
  useEffect(() => {
    const f = localStorage.getItem("categories");
    const g = JSON.parse(f || "[]");
    const newG = g.filter((cat: string) => !(cat in Categories));
    newG.forEach((cat: string) => {
      Categories[cat] = cat;
    });

    const b = localStorage.getItem("toDos");
    const c = JSON.parse(b || "[]");

    setToDos(c);
  }, []);
  return (
    <div>
      <h1>To Do List</h1>
      <button
        onClick={() => {
          if (newCat.trim() === "") return;
          Categories[newCat.trim()] = newCat.trim();
          setNewCat("");

          //LocalStorage에 카테고리 저장
          localStorage.setItem("categories", JSON.stringify(Object.keys(Categories)));
        }}
      >
        Cat +
      </button>
      <input style={{ width: "80px" }} value={newCat} onChange={(e) => setNewCat(e.target.value)} />
      <hr />
      <select value={category} onInput={onInput}>
        {Object.entries(Categories).map(([key, value]) => (
          <option key={key} value={value}>
            {value}
          </option>
        ))}
      </select>

      <CreateToDo />
      {toDos?.map((toDo) => (
        <ToDo key={toDo.id} {...toDo} />
      ))}
    </div>
  );
};
export default ToDoList;
