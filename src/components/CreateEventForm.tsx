'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from './Button';
// import { CreateEventDto } from '@/types'; // Removed - not exported

interface CreateEventDto {
  title: string;
  description?: string;
  date: string;
  time: string;
  startTime: string;
  endTime: string;
  location: string;
  maxAttendees?: number;
}


interface CreateEventFormProps {
  onSubmit: (data: CreateEventDto) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

export const CreateEventForm: React.FC<CreateEventFormProps> = ({
  onSubmit,
  onCancel,
  loading = false
}) => {
  const [error, setError] = useState<string>('');
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm<CreateEventDto>();

  const startTime = watch('startTime');
  const endTime = watch('endTime');

  const handleFormSubmit = async (data: CreateEventDto) => {
    try {
      setError('');
      await onSubmit(data);
    } catch (err: any) {
      console.error('Error creating event:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Failed to create event. Please try again.';
      setError(errorMessage);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          Event Title *
        </label>
        <input
          type="text"
          id="title"
          {...register('title', { required: 'Event title is required' })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          placeholder="e.g., Shabbat Dinner"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          id="description"
          rows={3}
          {...register('description')}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          placeholder="Optional description of the event..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="eventDate" className="block text-sm font-medium text-gray-700">
            Event Date *
          </label>
          <input
            type="date"
            id="eventDate"
            {...register('eventDate', { required: 'Event date is required' })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          />
          {errors.eventDate && (
            <p className="mt-1 text-sm text-red-600">{errors.eventDate.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="maxGuests" className="block text-sm font-medium text-gray-700">
            Max Guests
          </label>
          <input
            type="number"
            id="maxGuests"
            min="1"
            {...register('maxGuests', { min: { value: 1, message: 'Must be at least 1' } })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            placeholder="20"
          />
          {errors.maxGuests && (
            <p className="mt-1 text-sm text-red-600">{errors.maxGuests.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="startTime" className="block text-sm font-medium text-gray-700">
            Start Time *
          </label>
          <input
            type="time"
            id="startTime"
            {...register('startTime', { required: 'Start time is required' })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          />
          {errors.startTime && (
            <p className="mt-1 text-sm text-red-600">{errors.startTime.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="endTime" className="block text-sm font-medium text-gray-700">
            End Time *
          </label>
          <input
            type="time"
            id="endTime"
            {...register('endTime', { 
              required: 'End time is required',
              validate: (value) => {
                if (startTime && value && value <= startTime) {
                  return 'End time must be after start time';
                }
                return true;
              }
            })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          />
          {errors.endTime && (
            <p className="mt-1 text-sm text-red-600">{errors.endTime.message}</p>
          )}
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          loading={loading}
        >
          Create Event
        </Button>
      </div>
    </form>
  );
};
