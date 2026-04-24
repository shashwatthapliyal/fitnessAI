import React from 'react';
import Card from '../../components/ui/Card';
import CaloriesChart from '../../components/charts/CaloriesChart';
import ProgressChart from '../../components/charts/ProgressChart';

const Analytics = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600">Track your fitness progress and insights</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Calorie Intake Over Time">
          <CaloriesChart />
        </Card>

        <Card title="Progress Tracking">
          <ProgressChart />
        </Card>
      </div>

      <Card title="Weekly Summary">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">1,250</p>
            <p className="text-sm text-gray-600">Avg. Daily Calories</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">5</p>
            <p className="text-sm text-gray-600">Workouts This Week</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">85%</p>
            <p className="text-sm text-gray-600">Goal Achievement</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Analytics;