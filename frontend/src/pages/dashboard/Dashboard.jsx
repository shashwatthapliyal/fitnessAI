import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchDiets } from '../../features/diet/dietSlice';
import { fetchWorkouts } from '../../features/workout/workoutSlice';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import { useNavigate } from 'react-router-dom';
import { Utensils, Dumbbell, TrendingUp, Calendar } from 'lucide-react';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { diets, isLoading: dietLoading } = useSelector((state) => state.diet);
  const { workouts, isLoading: workoutLoading } = useSelector((state) => state.workout);

  useEffect(() => {
    dispatch(fetchDiets());
    dispatch(fetchWorkouts());
  }, [dispatch]);

  const stats = [
    {
      title: 'Active Diets',
      value: diets.length,
      icon: Utensils,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Active Workouts',
      value: workouts.length,
      icon: Dumbbell,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'This Week',
      value: '5 sessions',
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: 'Progress',
      value: '75%',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.username || 'User'}!
        </h1>
        <p className="text-gray-600">Here's your fitness overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card title="Quick Actions">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            onClick={() => navigate('/diet')}
            className="flex items-center justify-center space-x-2 h-12"
          >
            <Utensils className="h-5 w-5" />
            <span>View Diet Plans</span>
          </Button>
          <Button
            onClick={() => navigate('/workout')}
            variant="secondary"
            className="flex items-center justify-center space-x-2 h-12"
          >
            <Dumbbell className="h-5 w-5" />
            <span>View Workouts</span>
          </Button>
        </div>
      </Card>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Recent Diets">
          {dietLoading ? (
            <Loader />
          ) : diets.length > 0 ? (
            <div className="space-y-3">
              {diets.slice(0, 3).map((diet) => (
                <div key={diet._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{diet.name}</p>
                    <p className="text-sm text-gray-600">{diet.totalCalories} calories</p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate('/diet')}
                  >
                    View
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No diets created yet</p>
          )}
        </Card>

        <Card title="Recent Workouts">
          {workoutLoading ? (
            <Loader />
          ) : workouts.length > 0 ? (
            <div className="space-y-3">
              {workouts.slice(0, 3).map((workout) => (
                <div key={workout._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{workout.name}</p>
                    <p className="text-sm text-gray-600">{workout.duration} minutes</p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate('/workout')}
                  >
                    View
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No workouts created yet</p>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;