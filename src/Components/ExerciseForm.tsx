import { useState, useEffect } from 'react'
import type { Exercise, ExerciseFormData, Category } from '../Interfaces/Exercise'

interface ExerciseFormProps {
  onAdd: (data: ExerciseFormData) => void
  onUpdate: (id: string, data: ExerciseFormData) => void
  editing: Exercise | null
  onCancel: () => void
}


const categories: Category[] = ['Kardiyo', 'İdman']

const initialForm: ExerciseFormData = {
  name: '',
  category: 'Kardiyo',
  duration: 30,
}

function ExerciseForm({ onAdd, onUpdate, editing, onCancel }: ExerciseFormProps) {
  const [form, setForm] = useState<ExerciseFormData>(initialForm)


  useEffect(() => {
    if (editing) {
      setForm({
        name: editing.name,
        category: editing.category,
        sets: editing.sets,
        reps: editing.reps,
        duration: editing.duration,
      })
    } else {
      setForm(initialForm)
    }
  }, [editing])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }


  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const category = e.target.value as Category
    if (category === 'Kardiyo') {
      setForm({ name: form.name, category, duration: 30 })
    } else {
      setForm({ name: form.name, category, sets: 3, reps: 10 })
    }
  }

  // Hata kontrol
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) {
      alert('Egzersiz adı boş olamaz!')
      return
    }
    if (editing) {
      onUpdate(editing.id, form)
    } 
    else {
      onAdd(form)
    }

    setForm(initialForm)
  }

  return (
    <div className="card p-4">
      <h5 className="mb-3">{editing ? '✏️ Egzersizi Düzenle' : '➕ Yeni Egzersiz Ekle'}</h5>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label className="form-label">Egzersiz Adı</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Örn: Squat, Koşu..."
            className="form-control"
          />
        </div>


        <div className="mb-3">
          <label className="form-label">Kategori</label>
          <select
            name="category"
            value={form.category}
            onChange={handleCategoryChange}
            className="form-select"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {form.category === 'Kardiyo' && (
          <div className="mb-3">
            <label className="form-label">Süre (dakika)</label>
            <input
              type="number"
              name="duration"
              min={1}
              max={300}
              value={form.duration}
              onChange={handleChange}
              className="form-control"
            />
          </div>
        )}

        {form.category === 'İdman' && (
          <div className="row mb-3">
            <div className="col">
              <label className="form-label">Set</label>
              <input
                type="number"
                name="sets"
                min={1}
                max={20}
                value={form.sets}
                onChange={handleChange}
                className="form-control"
              />
            </div>
            <div className="col">
              <label className="form-label">Tekrar</label>
              <input
                type="number"
                name="reps"
                min={1}
                max={100}
                value={form.reps}
                onChange={handleChange}
                className="form-control"
              />
            </div>
          </div>
        )}

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            {editing ? 'Güncelle' : 'Ekle'}
          </button>

          
          {editing && (
            <button type="button" onClick={onCancel} className="btn btn-secondary">
              İptal
            </button>
          )}
        </div>

      </form>
    </div>
  )
}

export default ExerciseForm