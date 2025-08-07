import { create } from "zustand";
import { v4 as uuidv4 } from "uuid"; // Import uuid
import { persist } from "zustand/middleware";

export interface Habit {
  id: string;
  name: string;
  frequency: "weekly" | "monthly";
  goal:number;
  completedDates: string[];
  createdAt: string;
}
interface HabitState {
  habits: Habit[];
  addHabit: (name: string, frequency: "weekly" | "monthly",goal:number) => void;
  removeHabit: (id: string) => void;
  toggleHabit: (id: string, date: string) => void;
  fetchHabits: () => Promise<void>;
  isLoading: boolean;
  err: string | null;
}
const useHabitStore = create<HabitState>()(
  persist(
    (set) => ({

      habits: [],
      isLoading: false,
      err: null,

      addHabit: (name, frequency,goal) =>
        set((state) => ({
          habits: [
            ...state.habits,
            {
              id: uuidv4(),
              name: name,
              frequency: frequency,
              goal:goal,
              completedDates: [],
              createdAt: new Date().toISOString(),
            },
          ],
        })),

      removeHabit: (id) => {
        set((state) => ({
          habits: state.habits.filter((habit) => habit.id !== id),
        }));
      },

      toggleHabit: (id, date) =>
        set((state) => ({
          habits: state.habits.map((habit) =>
            habit.id === id
              ? {
                  ...habit,
                  completedDates: habit.completedDates.includes(date)
                    ? habit.completedDates.filter((d) => d !== date)
                    : [...habit.completedDates, date],
                }
              : habit
          ),
        })),

      fetchHabits: async () => {
        set({isLoading:true})
        try{
            await new Promise((resolve)=>setTimeout(resolve,1000))

        }catch(e){
            console.log(e);
        }
      },
     
    }),
    {
      name: "habits",
    }
  )
);

export default useHabitStore;
