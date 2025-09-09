import { toDoState, type IToDo } from "../atoms";
import { useSetAtom } from "jotai";
import { Categories } from "../atoms";

const ToDo = ({ text, category, id }: IToDo) => {
  const setToDos = useSetAtom(toDoState);
  const onClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setToDos((prev) => {
      const targetIndex = prev.findIndex((toDo) => toDo.id === id);
      const newToDo = { text, id, category: event.currentTarget.name as IToDo["category"] };
      const a = [...prev.slice(0, targetIndex), newToDo, ...prev.slice(targetIndex + 1)];
      const b = JSON.stringify(a);
      localStorage.setItem("toDos", b);
      return a;
    });
  };

  return (
    <li>
      <span>{text}</span>
      {Object.entries(Categories)
        .filter(([_, value]) => value !== category)
        .map(([key, value]) => (
          <button key={key} name={value} onClick={onClick}>
            {value.charAt(0) + value.slice(1).toLowerCase()}
          </button>
        ))}
    </li>
  );
};
export default ToDo;
