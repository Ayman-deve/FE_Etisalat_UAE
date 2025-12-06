import { IClassStatus } from '@/types/interfaces';
import { DateUtils } from '@/utils/dateUtils';

interface TimesheetTableProps {
  studentName: string;
  classStatuses: IClassStatus[];
}

const TimesheetTable = ({ studentName, classStatuses }: TimesheetTableProps): JSX.Element => {
  const getStatusClass = (status: string): string => {
    switch (status) {
      case 'current':
        return 'status-current';
      case 'next':
        return 'status-next';
      case 'upcoming':
        return 'status-upcoming';
      case 'past':
        return 'status-past';
      default:
        return '';
    }
  };

  const getStatusLabel = (status: string): string => {
    switch (status) {
      case 'current':
        return 'Current';
      case 'next':
        return 'Next';
      case 'upcoming':
        return 'Upcoming';
      case 'past':
        return 'Past';
      default:
        return '';
    }
  };

  return (
    <div className="timesheet-container">
      <h2>Schedule for {studentName}</h2>
      <div className="table-wrapper">
        <table className="timesheet-table">
          <thead>
            <tr>
              <th>Class Name</th>
              <th>Date</th>
              <th>Day</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {classStatuses.length === 0 ? (
              <tr>
                <td colSpan={6} className="no-data">
                  No classes found
                </td>
              </tr>
            ) : (
              classStatuses.map((classStatus) => (
                <tr key={classStatus.class.id} className={getStatusClass(classStatus.status)}>
                  <td>{classStatus.class.name}</td>
                  <td>{DateUtils.formatDate(classStatus.class.date)}</td>
                  <td>{classStatus.class.dayOfWeek}</td>
                  <td>{DateUtils.formatTime(classStatus.class.startTime)}</td>
                  <td>{DateUtils.formatTime(classStatus.class.endTime)}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(classStatus.status)}`}>
                      {getStatusLabel(classStatus.status)}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TimesheetTable;

