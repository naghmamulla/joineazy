import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createSubmission, updateSubmission, getSubmissionStatus } from '../../services/submissionService';

const SubmissionForm = ({ project, groupId, existingSubmission }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const [form, setForm] = useState({
    submission_url: existingSubmission?.submission_url || '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (!existingSubmission) {
      checkSubmissionStatus();
    }
  }, [project.id]);

  const checkSubmissionStatus = async () => {
    const response = await getSubmissionStatus(project.id);
    if (response.success) {
      setSubmissionStatus(response.data);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.submission_url.trim()) {
      setError('Submission URL is required');
      return;
    }

    setLoading(true);

    let response;
    if (existingSubmission) {
      response = await updateSubmission(existingSubmission.id, form);
    } else {
      const submissionData = {
        project_id: project.id,
        submission_url: form.submission_url,
      };
      
      if (project.type === 'group') {
        submissionData.group_id = groupId;
      }

      response = await createSubmission(submissionData);
    }

    setLoading(false);

    if (response.success) {
      alert(existingSubmission ? 'Submission updated successfully!' : 'Submission created successfully!');
      navigate('/projects');
    } else {
      setError(response.message);
    }
  };

  const canSubmit = submissionStatus?.submitted === false || existingSubmission;

  if (submissionStatus?.submitted && !existingSubmission) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-yellow-800 mb-2">Already Submitted</h3>
        <p className="text-yellow-700">
          Your group has already submitted this project. Contact a team member if you need to make changes.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">
        {existingSubmission ? 'Update Submission' : 'Submit Project'}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Submission URL *
          </label>
          <input
            type="url"
            name="submission_url"
            value={form.submission_url}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="https://github.com/your-repo/project"
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            Provide a link to your GitHub repository, Google Drive, or other hosting platform
          </p>
          {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-900 mb-2">Submission Guidelines</h4>
          <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
            <li>Ensure your repository/files are accessible</li>
            <li>Include a README with setup instructions</li>
            <li>Test your submission link before submitting</li>
            {project.type === 'group' && (
              <li>Any group member can update the submission before the deadline</li>
            )}
          </ul>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 rounded-lg transition duration-150"
          >
            {loading ? 'Submitting...' : existingSubmission ? 'Update Submission' : 'Submit Project'}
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

export default SubmissionForm;