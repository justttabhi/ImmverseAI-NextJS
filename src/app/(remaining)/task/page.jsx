'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  GetAllTasks,
  GetAllUsers
} from '@/helper/getRequest';
import {
  AddTask,
  UpdateTask,
  DeleteTask,
  CompleteTask
} from '@/helper/postRequest';  // or wherever you put your API helpers

export default function Task() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [currentTaskId, setCurrentTaskId] = useState(null);  // for edit mode

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      title: '',
      description: '',
      dueDate: '',
      priority: 'low',
      assignedTo: '',
      dependsOn: '',
      isComplete: false
    }
  });

  useEffect(() => {
    fetchUsers();
    fetchTasks();
  }, []);

  const fetchUsers = async () => {
    try {
      const resp = await GetAllUsers();
      setUsers(resp || []);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  const fetchTasks = async () => {
    try {
      const resp = await GetAllTasks();
      setTasks(resp || []);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  const openModalForNew = () => {
    setCurrentTaskId(null);
    reset({
      title: '',
      description: '',
      dueDate: '',
      priority: 'low',
      assignedTo: '',
      dependsOn: '',
      isComplete: false
    });
    setModalOpen(true);
  };

  const openModalForEdit = (task) => {
    setCurrentTaskId(task.id);
    reset({
      title: task.title,
      description: task.description,
      dueDate: task.dueDate,
      priority: task.priority,
      assignedTo: task.assignedTo,
      dependsOn: task.dependsOn || '',
      isComplete: task.isComplete
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    reset({
      title: '',
      description: '',
      dueDate: '',
      priority: 'low',
      assignedTo: '',
      dependsOn: '',
      isComplete: false
    });
    setCurrentTaskId(null);
    setModalOpen(false);
  };

  const onSubmit = async (data) => {
    // Validate required fields
    if (!data.title || !data.description || !data.dueDate || !data.assignedTo) {
      // though RHF will enforce required, this is just fallback
      alert("Please fill in all required fields");
      return;
    }

    // Validate dependency
    // if (data.dependsOn) {
    //   const depTask = tasks.find(t => t.id.toString() === data.dependsOn.toString());
    //   if (depTask && !depTask.isComplete) {
    //     alert("Dependency task is not completed yet.");
    //     return;
    //   }
    // }

    try {
      if (currentTaskId) {
        // Update
        await UpdateTask(currentTaskId, data);
      } else {
        // Create
        await AddTask(data);
      }
      await fetchTasks();
      closeModal();
    } catch (err) {
      console.error("Error saving task:", err);
      alert("Failed to save task.");
    }
  };

  const handleDelete = async (taskId) => {
    // Check if some other task depends on this
    const isDepended = tasks.some(t => t.dependsOn && t.dependsOn.toString() === taskId.toString());
    if (isDepended) {
      alert("Cannot delete this task. Some other task depends on it.");
      return;
    }

    try {
      await DeleteTask(taskId);
      await fetchTasks();
    } catch (err) {
      console.error("Error deleting task:", err);
      alert("Failed to delete task.");
    }
  };

  const handleComplete = async (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    if (task.isComplete) {
      alert("Task is already completed.");
      return;
    }
    if (task.dependsOn) {
      const depTask = tasks.find(t => t.id.toString() === task.dependsOn.toString());
      if (depTask && !depTask.isComplete) {
        alert("Cannot complete this task. Dependency not completed yet.");
        return;
      }
    }
    try {
      await CompleteTask(taskId);
      await fetchTasks();
    } catch (err) {
      console.error("Error marking task complete:", err);
      alert("Failed to mark complete.");
    }
  };

  return (
    <div className="p-4 sm:ml-64">
      <div className="p-4 border-2 border-gray-200 border-dashed rounded-lg dark:border-gray-700">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Task List</h2>
          <button
            onClick={openModalForNew}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Create Task
          </button>
        </div>

        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Description</th>
                <th className="px-6 py-3">Assigned To</th>
                <th className="px-6 py-3">Due Date</th>
                <th className="px-6 py-3">Priority</th>
                <th className="px-6 py-3">Dependencies</th>
                <th className="px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr
                  key={task.id}
                  className={`odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200 ${task.isComplete ? 'bg-green-100' : ''}`}
                >
                  <td className="px-6 py-4">{task.title}</td>
                  <td className="px-6 py-4">{task.description}</td>
                  <td className="px-6 py-4">{task.assignedTo}</td>
                  <td className="px-6 py-4">{task.dueDate}</td>
                  <td className="px-6 py-4">{task.priority}</td>
                  <td className="px-6 py-4">
                    {task.dependsOn ? `Depends on Task ${task.dependsOn}` : 'No Dependencies'}
                  </td>
                  <td className="px-6 py-4 space-x-2">
                    {!task.isComplete && (
                      <button
                        onClick={() => handleComplete(task.id)}
                        className="text-green-600 hover:underline"
                      >
                        Mark Complete
                      </button>
                    )}
                    <button
                      onClick={() => openModalForEdit(task)}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 bg-gray-500/75 backdrop-blur-md flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-lg p-6 max-w-lg w-full">
              <h3 className="text-lg font-semibold text-gray-900">
                {currentTaskId ? 'Edit Task' : 'Create New Task'}
              </h3>
              <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
                <div>
                  <label>Title</label>
                  <input
                    {...register('title', { required: 'Title is required' })}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                  {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
                </div>

                <div>
                  <label>Description</label>
                  <input
                    {...register('description', { required: 'Description is required' })}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                  {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
                </div>

                <div>
                  <label>Due Date</label>
                  <input
                    type="date"
                    {...register('dueDate', { required: 'Due date is required' })}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                  {errors.dueDate && <p className="text-red-500 text-sm">{errors.dueDate.message}</p>}
                </div>

                <div>
                  <label>Priority</label>
                  <select {...register('priority')} className="w-full p-2 border border-gray-300 rounded-md">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label>Assign to</label>
                  <select
                    {...register('assignedTo', { required: 'Please select a user' })}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="">Select a user</option>
                    {users.map((user) => (
                      <option key={user.username} value={user.username}>
                        {user.username}
                      </option>
                    ))}
                  </select>
                  {errors.assignedTo && <p className="text-red-500 text-sm">{errors.assignedTo.message}</p>}
                </div>

                <div>
                  <label>Depends On (optional)</label>
                  <select
                    {...register('dependsOn')}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="">No Dependency</option>
                    {tasks
                      .filter((t) => !t.isComplete && t.id !== currentTaskId)
                      .map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.title} (Task {t.id})
                        </option>
                      ))}
                  </select>
                </div>

                {/* If editing you might allow toggling complete flag, but usually completion via button */}
                <div className="mt-4 flex justify-end space-x-2">
                  <button
                    onClick={closeModal}
                    type="button"
                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    {currentTaskId ? 'Update Task' : 'Save Task'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
