import { create } from "zustand";
import { persist } from "zustand/middleware";

type User = {
  name: string;
  email: string;
  password: string;
  phone?: string;
  age?: number;
};

const store = (set: Function) => ({
  name: "",
  email: "",
  password: "",
  phone: "",
  age: null,
  addUser: (user: User) => {
    console.log(user);
    set({ name: user.name });
    set({ email: user.email });
    set({ password: user.password });
    user.phone && set({ phone: user.phone });
    user.age && set({ age: user.age });
  },
  changeName: (name: string) => {
    console.log(name, "namee");
    set({ name: name });
  },
});

export const useStore = create(persist(store, { name: "user store" }));
