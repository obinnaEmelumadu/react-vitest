export const classOptions = [
  { value: 'class-9', label: 'Class 9 · Foundations' },
  { value: 'class-10', label: 'Class 10 · Explorations' },
  { value: 'class-11', label: 'Class 11 · Concentrations' },
  { value: 'class-12', label: 'Class 12 · Capstone' },
]

export const subjectsByClass: Record<string, string[]> = {
  'class-9': ['Algebra I', 'Earth Science', 'World History', 'Literature'],
  'class-10': ['Geometry', 'Biology', 'Civics', 'English Composition'],
  'class-11': ['Pre-Calculus', 'Chemistry', 'US History', 'Creative Writing'],
  'class-12': ['Calculus', 'Physics', 'Economics', 'Speech & Debate'],
}

export const fallbackSubjects = ['Mathematics', 'Science', 'History', 'Language Arts']

