import { useSetAtom } from "jotai";
import { useForm } from "react-hook-form";
import { toDoState } from "../atoms";
import { useAtomValue } from "jotai";
import { categoryState } from "../atoms";

interface IForm {
  toDo: string;
}

const CreateToDo = () => {
  const setToDos = useSetAtom(toDoState);
  const category = useAtomValue(categoryState);
  const { register, handleSubmit, setValue } = useForm<IForm>();
  const handleValid = ({ toDo }: IForm) => {
    setToDos((prev) => {
      const a = [{ text: toDo, id: Date.now(), category }, ...prev];
      const b = JSON.stringify(a);
      localStorage.setItem("toDos", b);
      return a;
    });
    setValue("toDo", "");
  };
  return (
    <form onSubmit={handleSubmit(handleValid)}>
      <input {...register("toDo", { required: "Please write a To Do" })} placeholder="Write a to do" />
      <button>Add</button>
    </form>
  );
};
export default CreateToDo;
