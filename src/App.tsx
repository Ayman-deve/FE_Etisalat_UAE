import { useState, Suspense, lazy } from 'react';
import { TimesheetFacade } from '@/business/TimesheetFacade';
import { MockApiService } from '@/data/concretes/MockApiService';
import { IStudentTimesheetResponse, IClassStatus } from '@/types/interfaces';
import { StudentForm } from './components/StudentForm';
import { ErrorMessage } from './components/ErrorMessage';

// Lazy Loading for optimization
const TimesheetTable = lazy(() => import('./components/TimesheetTable'));

function App(): JSX.Element {
  const [timesheetData, setTimesheetData] = useState<IStudentTimesheetResponse | null>(null);
  const [classStatuses, setClassStatuses] = useState<IClassStatus[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize Façade with Strategy pattern implementation
  const timesheetFacade = new TimesheetFacade(new MockApiService());

  const handleStudentIdSubmit = async (studentId: string): Promise<void> => {
    setIsLoading(true);
    setError(null);
    setTimesheetData(null);
    setClassStatuses([]);

    try {
      // Use Façade to fetch data (no HTTP calls in component)
      const response = await timesheetFacade.fetchStudentTimesheet(studentId);
      setTimesheetData(response);

      // Get class statuses using Façade
      const statuses = timesheetFacade.getClassStatus(response.classes);
      setClassStatuses(statuses);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred while fetching timesheet';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Smart Student TimeSheet</h1>
        <p>Enter your Student ID to view your schedule</p>
      </header>

      <main className="app-main">
        <StudentForm onSubmit={handleStudentIdSubmit} isLoading={isLoading} />

        {error && <ErrorMessage message={error} onDismiss={() => setError(null)} />}

        {timesheetData && (
          <Suspense fallback={<div className="loading">Loading timesheet...</div>}>
            <TimesheetTable studentName={timesheetData.studentName} classStatuses={classStatuses} />
          </Suspense>
        )}
      </main>
    </div>
  );
}

export default App;

