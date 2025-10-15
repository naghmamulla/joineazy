import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createGrade, updateGrade } from '../../services/gradeService';

const GradeForm = ({ submission, existingGrade }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    score: existingGrade?.score || '',
    feedback: existingGrade?.feedback || '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    let newErrors = {};
    
    if (!form.score) {
      newErrors.score = 'Score is required';
    } else if (form.score < 0 || form.score > 100) {
      newErrors.score = 'Score must be between 0 and 100';
    }

    if (!form.feedback.trim()) {
      newErrors.feedback = 'Feedback is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    setLoading(true);

    let response;
    if (existingGrade) {
      response = await updateGrade(existingGrade.id, {
        score: parseFloat(form.score),
        feedback: form.feedback
      });
    } else {
      response = await createGrade({
        submission_id: submission.id,
        score: parseFloat(form.score),
        feedback: form.feedback
      });
    }

    setLoading(false);

    if (response.success) {
      alert(existingGrade ? 'Grade updated successfully!' : 'Grade submitted successfully!');
      navigate('/submissions');
    } else {
      alert(response.message);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-6">
        {existingGrade ? 'Update Grade' : 'Grade Submission'}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Score (0-100) *
          </label>
          <input
            type="number"
            name="score"
            value={form.score}
            onChange={handleChange}
            min="0"
            max="100"
            step="0.1"
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.score ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="85"
          />
          {errors.score && <p className="text-red-500 text-xs mt-1">{errors.score}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Feedback *
          </label>
          <textarea
            name="feedback"
            value={form.feedback}
            onChange={handleChange}
            rows="6"
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.feedback ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Provide detailed feedback on the submission..."
          />
          {errors.feedback && <p className="text-red-500 text-xs mt-1">{errors.feedback}</p>}
          <p className="text-xs text-gray-500 mt-1">
            Provide constructive feedback to help students improve
          </p>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 rounded-lg transition duration-150"
          >
            {loading ? 'Saving...' : existingGrade ? 'Update Grade' : 'Submit Grade'}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-3 rounded-lg transition duration-150"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default GradeForm;