import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import axiosInstance from "../../services/api/axiosInstance";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Loader from "../../components/ui/Loader";
import { toast } from "react-toastify";
import { setUser } from "../../features/auth/authSlice";
import { User, Mail, Calendar, Ruler, Dumbbell, Target } from "lucide-react";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: user?.profile?.firstName || "",
      lastName: user?.profile?.lastName || "",
      age: user?.profile?.age || "",
      weight: user?.profile?.weight || "",
      height: user?.profile?.height || "",
      fitnessGoal: user?.profile?.fitnessGoal || "",
      activityLevel: user?.profile?.activityLevel || "",
    },
  });

  useEffect(() => {
    if (user?.profile) {
      reset({
        firstName: user.profile.firstName || "",
        lastName: user.profile.lastName || "",
        age: user.profile.age || "",
        weight: user.profile.weight || "",
        height: user.profile.height || "",
        fitnessGoal: user.profile.fitnessGoal || "",
        activityLevel: user.profile.activityLevel || "",
      });
    }
  }, [user, reset]);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.put("/users/profile", data);
      dispatch(setUser({ ...user, profile: response.data.data.user.profile }));
      toast.success("Profile updated successfully!");
      setIsEditing(false);
    } catch (error) {
      toast.error("Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  if (!user) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-600">
            Manage your personal information and fitness goals
          </p>
        </div>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <Card className="lg:col-span-1">
          <div className="text-center">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="h-12 w-12 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              {user.username}
            </h2>
            <p className="text-gray-600">{user.email}</p>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                <Mail className="h-4 w-4" />
                <span>{user.email}</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>
                  Joined {new Date(user.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Profile Form */}
        <Card className="lg:col-span-2" title="Personal Information">
          {isEditing ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  placeholder="Enter your first name"
                  {...register("firstName")}
                />

                <Input
                  label="Last Name"
                  placeholder="Enter your last name"
                  {...register("lastName")}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="Age"
                  type="number"
                  placeholder="25"
                  {...register("age", {
                    min: {
                      value: 13,
                      message: "Must be at least 13 years old",
                    },
                    max: { value: 120, message: "Invalid age" },
                  })}
                  error={errors.age?.message}
                />

                <Input
                  label="Weight (kg)"
                  type="number"
                  step="0.1"
                  placeholder="70"
                  {...register("weight", {
                    min: { value: 30, message: "Weight must be at least 30kg" },
                    max: { value: 300, message: "Invalid weight" },
                  })}
                  error={errors.weight?.message}
                />

                <Input
                  label="Height (cm)"
                  type="number"
                  placeholder="175"
                  {...register("height", {
                    min: {
                      value: 100,
                      message: "Height must be at least 100cm",
                    },
                    max: { value: 250, message: "Invalid height" },
                  })}
                  error={errors.height?.message}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fitness Goal
                  </label>
                  <select
                    {...register("fitnessGoal")}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select goal</option>
                    <option value="weight_loss">Weight Loss</option>
                    <option value="muscle_gain">Muscle Gain</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="endurance">Endurance</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Activity Level
                  </label>
                  <select
                    {...register("activityLevel")}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select activity level</option>
                    <option value="sedentary">Sedentary</option>
                    <option value="lightly_active">Lightly Active</option>
                    <option value="moderately_active">Moderately Active</option>
                    <option value="very_active">Very Active</option>
                    <option value="extremely_active">Extremely Active</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsEditing(false);
                    reset();
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" loading={isLoading}>
                  Save Changes
                </Button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Personal Details
                  </h3>
                  <div className="mt-2 space-y-2">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span>
                        {user.profile?.firstName || "Not set"}{" "}
                        {user.profile?.lastName || ""}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span>Age: {user.profile?.age || "Not set"}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Physical Stats
                  </h3>
                  <div className="mt-2 space-y-2">
                    <div className="flex items-center space-x-2">
                      <Dumbbell className="h-4 w-4 text-gray-400" />
                      <span>
                        Weight:{" "}
                        {user.profile?.weight
                          ? `${user.profile.weight} kg`
                          : "Not set"}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Ruler className="h-4 w-4 text-gray-400" />
                      <span>
                        Height:{" "}
                        {user.profile?.height
                          ? `${user.profile.height} cm`
                          : "Not set"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  Fitness Goals
                </h3>
                <div className="mt-2 space-y-2">
                  <div className="flex items-center space-x-2">
                    <Target className="h-4 w-4 text-gray-400" />
                    <span>
                      Goal:{" "}
                      {user.profile?.fitnessGoal
                        ? user.profile.fitnessGoal.replace("_", " ")
                        : "Not set"}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Target className="h-4 w-4 text-gray-400" />
                    <span>
                      Activity Level:{" "}
                      {user.profile?.activityLevel
                        ? user.profile.activityLevel.replace("_", " ")
                        : "Not set"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Profile;
