import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useForm } from 'react-hook-form';
import { Plus, Minus } from 'lucide-react';

const CalorieTracker = () => {
  const [meals, setMeals] = useState([]);
  const [totalCalories, setTotalCalories] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const calories = parseInt(data.calories) || 0;
    const newMeal = {
      id: Date.now(),
      name: data.name,
      calories,
      time: new Date().toLocaleTimeString(),
    };

    setMeals([...meals, newMeal]);
    setTotalCalories(totalCalories + calories);
    reset();
  };

  const removeMeal = (id, calories) => {
    setMeals(meals.filter(meal => meal.id !== id));
    setTotalCalories(totalCalories - calories);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Calorie Tracker</h1>
        <p className="text-gray-600">Track your daily calorie intake</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add Meal Form */}
        <Card title="Add Meal">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Meal Name"
              placeholder="e.g., Chicken Salad"
              {...register('name', { required: 'Meal name is required' })}
              error={errors.name?.message}
            />

            <Input
              label="Calories"
              type="number"
              placeholder="e.g., 350"
              {...register('calories', {
                required: 'Calories are required',
                min: { value: 1, message: 'Calories must be positive' }
              })}
              error={errors.calories?.message}
            />

            <Button type="submit" className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Meal
            </Button>
          </form>
        </Card>

        {/* Daily Summary */}
        <Card title="Today's Summary">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {totalCalories}
            </div>
            <p className="text-gray-600">Total Calories</p>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Goal:</span>
                <span>2,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Remaining:</span>
                <span className={totalCalories > 2000 ? 'text-red-600' : 'text-green-600'}>
                  {Math.max(0, 2000 - totalCalories)}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Meal List */}
        <Card title="Today's Meals">
          {meals.length > 0 ? (
            <div className="space-y-3">
              {meals.map((meal) => (
                <div key={meal.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{meal.name}</p>
                    <p className="text-sm text-gray-500">{meal.time}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-gray-900">{meal.calories} cal</span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => removeMeal(meal.id, meal.calories)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No meals added yet</p>
          )}
        </Card>
      </div>
    </div>
  );
};

export default CalorieTracker;