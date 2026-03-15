import type { Exercise } from '../Interfaces/Exercise'

interface ExerciseCardProps {
  exercise: Exercise
  onDelete: (id: string) => void
  onEdit: (exercise: Exercise) => void
  onToggle: (id: string) => void
}



function ExerciseCard({ exercise, onDelete, onEdit, onToggle }: ExerciseCardProps) {
  const handleDelete = () => {
    if (confirm(`"${exercise.name}" egzersizini silmek istediğinize emin misiniz?`)) {
      onDelete(exercise.id)
    }
  }

  return (
    <div className="card p-3 mb-2">
      <div className="d-flex justify-content-between align-items-center">
        <h5 className={exercise.completed ? 'text-decoration-line-through text-muted' : ''}>
          {exercise.name}
        </h5>
        <span className="badge bg-secondary">{exercise.category}</span>
      </div>


      <p className="text-muted mb-2">
        {exercise.category === 'Kardiyo'
          ? `⏱️ ${exercise.duration} dakika`
          : `${exercise.sets} set × ${exercise.reps} tekrar`
        }
      </p>


      <div className="d-flex gap-2">
        <button onClick={() => onToggle(exercise.id)} className="btn btn-sm btn-outline-success">
          {exercise.completed ? '✅ Tamamlandı' : '⬜ Tamamla'}
        </button>

        <button onClick={() => onEdit(exercise)} className="btn btn-sm btn-outline-primary">
          Düzenle
        </button>
        
        <button onClick={handleDelete} className="btn btn-sm btn-outline-danger">
          Sil
        </button>
      </div>
    </div>
  )
}

export default ExerciseCard