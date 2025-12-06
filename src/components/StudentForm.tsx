import { useState, FormEvent } from 'react';

interface StudentFormProps {
  onSubmit: (studentId: string) => void;
  isLoading: boolean;
}

export const StudentForm = ({ onSubmit, isLoading }: StudentFormProps): JSX.Element => {
  const [studentId, setStudentId] = useState<string>('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (studentId.trim()) {
      onSubmit(studentId);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="student-form">
      <div className="form-group">
        <label htmlFor="studentId">Student ID:</label>
        <input
          type="text"
          id="studentId"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="Enter your Student ID"
          disabled={isLoading}
          required
        />
      </div>
      <button type="submit" disabled={isLoading || !studentId.trim()}>
        {isLoading ? 'Loading...' : 'Get Schedule'}
      </button>
    </form>
  );
};

