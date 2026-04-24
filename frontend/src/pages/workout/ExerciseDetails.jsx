import React from 'react';
import { useParams } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { ArrowLeft } from 'lucide-react';

const ExerciseDetails = () => {
  const { id } = useParams();

  // Mock exercise data - in real app, fetch from API
  const exercise = {
    id,
    name: 'Push-ups',
    description: 'A classic bodyweight exercise that targets the chest, shoulders, and triceps.',
    sets: 3,
    reps: 15,
    duration: 30,
    restTime: 60,
    instructions: [
      'Start in a plank position with hands slightly wider than shoulder-width apart',
      'Lower your body until your chest nearly touches the floor',
      'Push yourself back up to the starting position',
      'Keep your core engaged throughout the movement'
    ],
    tips: [
      'Keep your body in a straight line from head to heels',
      'Don\'t let your hips sag or pike up',
      'Breathe out as you push up',
      'Modify on your knees if needed'
    ]
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="outline" size="sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Workouts
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{exercise.name}</h1>
          <p className="text-gray-600">Exercise Details</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card title="Description">
            <p className="text-gray-700">{exercise.description}</p>
          </Card>

          <Card title="Instructions">
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              {exercise.instructions.map((instruction, index) => (
                <li key={index}>{instruction}</li>
              ))}
            </ol>
          </Card>

          <Card title="Tips">
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              {exercise.tips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Workout Details">
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Sets:</span>
                <span className="font-medium">{exercise.sets}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Reps:</span>
                <span className="font-medium">{exercise.reps}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Duration:</span>
                <span className="font-medium">{exercise.duration} sec</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Rest Time:</span>
                <span className="font-medium">{exercise.restTime} sec</span>
              </div>
            </div>
          </Card>

          <Card title="Progress">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
              <p className="text-sm text-gray-600">Completion Rate</p>
              <div className="mt-4 bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ExerciseDetails;