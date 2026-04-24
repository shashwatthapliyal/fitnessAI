import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchWorkouts, fetchWorkoutRecommendations, createWorkout } from '../../features/workout/workoutSlice';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import Modal from '../../components/ui/Modal';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { Plus, Dumbbell, Clock, Target } from 'lucide-react';

const WorkoutPlan = () => {
  const dispatch = useDispatch();
  const { workouts, recommendations, isLoading, error } = useSelector((state) => state.workout);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    dispatch(fetchWorkouts());
    dispatch(fetchWorkoutRecommendations());
  }, [dispatch]);

  const onSubmit = async (data) => {
    try {
      await dispatch(createWorkout(data)).unwrap();
      toast.success('Workout created successfully!');
      setShowCreateModal(false);
      reset();
    } catch (error) {
      toast.error('Failed to create workout');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Workout Plans</h1>
          <p className="text-gray-600">Manage your exercise routines and training plans</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Workout
        </Button>
      </div>

      {/* AI Recommendations */}
      {recommendations.length > 0 && (
        <Card title="AI Recommendations">
          <div className="space-y-3">
            {recommendations.map((rec, index) => (
              <div key={index} className="p-4 bg-blue-50 rounded-lg">
                <p className="text-blue-800">{rec}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* My Workouts */}
      <Card title="My Workout Plans">
        {isLoading ? (
          <Loader />
        ) : workouts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {workouts.map((workout) => (
              <Card key={workout._id} className="hover:shadow-md transition-shadow">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Dumbbell className="h-5 w-5 text-blue-600" />
                    <h3 className="font-semibold text-gray-900">{workout.name}</h3>
                  </div>
                  {workout.description && (
                    <p className="text-sm text-gray-600">{workout.description}</p>
                  )}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span>{workout.duration} min</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Target className="h-4 w-4 text-gray-400" />
                      <span className="capitalize">{workout.difficulty}</span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="w-full">
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Dumbbell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No workout plans yet</p>
            <Button onClick={() => setShowCreateModal(true)} className="mt-4">
              Create Your First Workout
            </Button>
          </div>
        )}
      </Card>

      {/* Create Workout Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Workout Plan"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Workout Name
            </label>
            <input
              type="text"
              {...register('name', { required: 'Workout name is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., Upper Body Strength"
            />
            {errors.name && (
              <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              {...register('description')}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Describe your workout plan..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Duration (minutes)
              </label>
              <input
                type="number"
                {...register('duration', {
                  required: 'Duration is required',
                  min: { value: 1, message: 'Duration must be positive' }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="60"
              />
              {errors.duration && (
                <p className="text-sm text-red-600 mt-1">{errors.duration.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Difficulty
              </label>
              <select
                {...register('difficulty')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowCreateModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit" loading={isLoading}>
              Create Workout
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default WorkoutPlan;