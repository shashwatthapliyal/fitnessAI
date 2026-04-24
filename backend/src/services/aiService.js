const axios = require('axios');

class AIService {
  constructor() {
    this.baseURL = process.env.AI_SERVICE_URL || 'http://ai-service:8000';
  }

  async getDietRecommendations(userId) {
    try {
      const response = await axios.post(`${this.baseURL}/diet/recommend`, { userId });
      return response.data;
    } catch (error) {
      throw new Error('AI service error for diet');
    }
  }

  async getWorkoutRecommendations(userId) {
    try {
      const response = await axios.post(`${this.baseURL}/workout/recommend`, { userId });
      return response.data;
    } catch (error) {
      throw new Error('AI service error for workout');
    }
  }
}

module.exports = new AIService();