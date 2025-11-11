import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'

type SelectionFormValues = {
  studentName: string
  classId: string
  subject: string
}

const classOptions = [
  { value: 'class-9', label: 'Class 9 · Foundations' },
  { value: 'class-10', label: 'Class 10 · Explorations' },
  { value: 'class-11', label: 'Class 11 · Concentrations' },
  { value: 'class-12', label: 'Class 12 · Capstone' },
]

const subjectsByClass: Record<string, string[]> = {
  'class-9': ['Algebra I', 'Earth Science', 'World History', 'Literature'],
  'class-10': ['Geometry', 'Biology', 'Civics', 'English Composition'],
  'class-11': ['Pre-Calculus', 'Chemistry', 'US History', 'Creative Writing'],
  'class-12': ['Calculus', 'Physics', 'Economics', 'Speech & Debate'],
}

const fallbackSubjects = ['Mathematics', 'Science', 'History', 'Language Arts']

function SelectionSummary({
  data,
  onEdit,
  onRestart,
}: {
  data: SelectionFormValues
  onEdit: () => void
  onRestart: () => void
}) {
  return (
    <div className="summary">
      <h2>Summary</h2>
      <p className="muted">
        Great! Here is a quick recap of the information you just shared.
      </p>

      <dl>
        <div>
          <dt>Name</dt>
          <dd>{data.studentName}</dd>
        </div>
        <div>
          <dt>Class</dt>
          <dd>{classOptions.find((option) => option.value === data.classId)?.label}</dd>
        </div>
        <div>
          <dt>Subject</dt>
          <dd>{data.subject}</dd>
        </div>
      </dl>

      <div className="actions">
        <button type="button" className="ghost" onClick={onEdit}>
          Edit Selection
        </button>
        <button type="button" onClick={onRestart}>
          Start Over
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const [selection, setSelection] = useState<SelectionFormValues | null>(null)
  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SelectionFormValues>({
    defaultValues: {
      studentName: '',
      classId: '',
      subject: '',
    },
  })

  const classId = watch('classId')

  const availableSubjects = useMemo(() => {
    if (!classId) return []
    return subjectsByClass[classId] ?? fallbackSubjects
  }, [classId])

  useEffect(() => {
    setValue('subject', '')
  }, [classId, setValue])

  const onSubmit = handleSubmit((data) => {
    setSelection(data)
  })

  const handleEditSelection = () => {
    setSelection(null)
  }

  const handleRestart = () => {
    reset()
    setSelection(null)
  }

  return (
    <main className="layout">
      <header>
        <p className="tag">Course Picker</p>
        <h1>Choose your class and subject</h1>
        <p className="muted">
          Use the form below to tell us who you are, the class you belong to, and
          the subject you would like to focus on.
        </p>
      </header>

      <section className="panel">
        {selection ? (
          <SelectionSummary
            data={selection}
            onEdit={handleEditSelection}
            onRestart={handleRestart}
          />
        ) : (
          <form className="form" onSubmit={onSubmit}>
            <label>
              <span>Full name</span>
              <input
                type="text"
                placeholder="e.g., Taylor Morgan"
                {...register('studentName', {
                  required: 'Please provide your name.',
                  minLength: {
                    value: 2,
                    message: 'Name must be at least 2 characters long.',
                  },
                })}
              />
              {errors.studentName && (
                <small role="alert">{errors.studentName.message}</small>
              )}
            </label>

            <label>
              <span>Class</span>
              <select
                {...register('classId', {
                  required: 'Select the class you attend.',
                })}
                defaultValue=""
              >
                <option value="" disabled>
                  Select a class
                </option>
                {classOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.classId && <small role="alert">{errors.classId.message}</small>}
            </label>

            <label>
              <span>Subject</span>
              <select
                disabled={!classId}
                {...register('subject', {
                  required: 'Pick a subject to continue.',
                })}
                defaultValue=""
              >
                <option value="" disabled>
                  {classId ? 'Select a subject' : 'Choose a class first'}
                </option>
                {availableSubjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
              {errors.subject && <small role="alert">{errors.subject.message}</small>}
            </label>

            <div className="actions">
              <button type="button" className="ghost" onClick={() => reset()}>
                Reset Form
              </button>
              <button type="submit" disabled={isSubmitting}>
                Review Selection
              </button>
            </div>
          </form>
        )}
      </section>
    </main>
  )
}

