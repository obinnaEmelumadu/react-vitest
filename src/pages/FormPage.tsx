import { useEffect, useMemo, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

import { classOptions, fallbackSubjects, subjectsByClass } from '../data/courseOptions'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { clearSelection, saveSelection } from '../store/formSlice'
import type { SelectionFormValues } from '../types/selection'

export default function FormPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const existingSelection = useAppSelector((state) => state.form.selection)

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SelectionFormValues>({
    defaultValues: existingSelection ?? {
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

  const previousClassId = useRef<string | undefined>(existingSelection?.classId)

  useEffect(() => {
    if (previousClassId.current === undefined) {
      previousClassId.current = classId
      return
    }

    if (previousClassId.current !== classId) {
      setValue('subject', '')
      previousClassId.current = classId
    }
  }, [classId, setValue])

  const onSubmit = handleSubmit((data) => {
    dispatch(saveSelection(data))
    navigate('/summary')
  })

  const handleReset = () => {
    reset()
    dispatch(clearSelection())
  }

  return (
    <main className="layout">
      <header>
        <p className="tag">Course Picker</p>
        <h1>Choose your class and subject</h1>
        <p className="muted">
          Use the form below to tell us who you are, the class you belong to, and the subject you
          would like to focus on.
        </p>
      </header>

      <section className="panel">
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
            {errors.studentName && <small role="alert">{errors.studentName.message}</small>}
          </label>

          <label>
            <span>Class</span>
            <select
              {...register('classId', {
                required: 'Select the class you attend.',
              })}
              defaultValue={existingSelection?.classId ?? ''}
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
              defaultValue={existingSelection?.subject ?? ''}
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
            <button type="button" className="ghost" onClick={handleReset}>
              Reset Form
            </button>
            <button type="submit" disabled={isSubmitting}>
              Review Selection
            </button>
          </div>
        </form>
      </section>
    </main>
  )
}
