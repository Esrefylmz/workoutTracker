import type { Exercise } from '../Interfaces/Exercise'
import ExerciseCard from './ExerciseCard'

interface ExerciseListProps {
  exercises: Exercise[]
  onDelete: (id: string) => void
  onEdit: (exercise: Exercise) => void
  onToggle: (id: string) => void
}

function ExerciseList({ exercises, onDelete, onEdit, onToggle }: ExerciseListProps) {
  if (exercises.length === 0) {
    return <p className="text-muted">Henüz egzersiz eklenmedi.</p>
  }

  
  return (
    <div>
      {exercises.map(exercise => (
        <ExerciseCard
          key={exercise.id}
          exercise={exercise}
          onDelete={onDelete}
          onEdit={onEdit}
          onToggle={onToggle}
        />
      ))}
    </div>
  )
}

export default ExerciseList