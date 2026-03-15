export type Category = "Kardiyo" | "İdman";

export interface Exercise {
  id: string;
  name: string;
  category: Category;
  sets?: number;
  reps?: number;
  duration?: number;
  completed: boolean;
}

export interface ExerciseFormData {
  name: string;
  category: Category;
  sets?: number;
  reps?: number;
  duration?: number;
}