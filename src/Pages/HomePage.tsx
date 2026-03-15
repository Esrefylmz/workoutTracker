import { useState } from 'react'
import type { Exercise, ExerciseFormData } from '../Interfaces/Exercise'
import ExerciseForm from '../Components/ExerciseForm'
import ExerciseList from '../Components/ExerciseList'

function HomePage() {
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [editing, setEditing] = useState<Exercise | null>(null)

  const handleAdd = (data: ExerciseFormData) => {
    const newExercise: Exercise = {
      id: Date.now().toString(),
      ...data,
      completed: false,
    }
    setExercises(prev => [newExercise, ...prev])
  }


  const handleUpdate = (id: string, data: ExerciseFormData) => {
    setExercises(prev =>
      prev.map(ex => (ex.id === id ? { ...ex, ...data } : ex))
    )
    setEditing(null)
  }


  const handleDelete = (id: string) => {
    setExercises(prev => prev.filter(ex => ex.id !== id))
    if (editing?.id === id) setEditing(null)
  }

  const handleToggle = (id: string) => {
    setExercises(prev =>
      prev.map(ex => (ex.id === id ? { ...ex, completed: !ex.completed } : ex))
    )
  }

  return (
    <div className="container py-5" style={{ maxWidth: '860px' }}>

      <h2 className="mb-4">Workout Tracker</h2>


      <div className="row g-4">

        <div className="col-md-5">
          <ExerciseForm
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            editing={editing}
            onCancel={() => setEditing(null)}
          />
        </div>

        <div className="col-md-7">
          <h5 className="mb-3">Egzersiz Listesi ({exercises.length})</h5>
          <ExerciseList
            exercises={exercises}
            onDelete={handleDelete}
            onEdit={setEditing}
            onToggle={handleToggle}
          />
        </div>

      </div>
    </div>
  )
}

export default HomePage