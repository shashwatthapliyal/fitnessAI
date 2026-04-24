import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchDiets, fetchDietRecommendations, createDiet } from '../../features/diet/dietSlice';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import Modal from '../../components/ui/Modal';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { Plus, Utensils } from 'lucide-react';

const DietPlan = () => {
  const dispatch = useDispatch();
  const { diets, recommendations, isLoading, error } = useSelector((state) => state.diet);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    dispatch(fetchDiets());
    dispatch(fetchDietRecommendations());
  }, [dispatch]);

  const onSubmit = async (data) => {
    try {
      await dispatch(createDiet(data)).unwrap();
      toast.success('Diet created successfully!');
      setShowCreateModal(false);
      reset();
    } catch (error) {
      toast.error('Failed to create diet');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Diet Plans</h1>
          <p className="text-gray-600">Manage your nutrition and meal plans</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Diet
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

      {/* My Diets */}
      <Card title="My Diet Plans">
        {isLoading ? (
          <Loader />
        ) : diets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {diets.map((diet) => (
              <Card key={diet._id} className="hover:shadow-md transition-shadow">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Utensils className="h-5 w-5 text-green-600" />
                    <h3 className="font-semibold text-gray-900">{diet.name}</h3>
                  </div>
                  {diet.description && (
                    <p className="text-sm text-gray-600">{diet.description}</p>
                  )}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Calories</p>
                      <p className="font-medium">{diet.totalCalories}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Protein</p>
                      <p className="font-medium">{diet.totalProtein}g</p>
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
            <Utensils className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No diet plans yet</p>
            <Button onClick={() => setShowCreateModal(true)} className="mt-4">
              Create Your First Diet
            </Button>
          </div>
        )}
      </Card>

      {/* Create Diet Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Diet Plan"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Diet Name
            </label>
            <input
              type="text"
              {...register('name', { required: 'Diet name is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., Weight Loss Plan"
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
              placeholder="Describe your diet plan..."
            />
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
              Create Diet
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default DietPlan;