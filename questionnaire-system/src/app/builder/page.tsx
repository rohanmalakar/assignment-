'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';

export default function CreateQuestionnairePage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('/api/questionnaires', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim() || undefined
        }),
      });

      if (response.ok) {
        const questionnaire = await response.json();
        router.push(`/builder/${questionnaire._id}`);
      } else {
        console.error('Failed to create questionnaire');
      }
    } catch (error) {
      console.error('Error creating questionnaire:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-green-600 hover:text-green-700 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Create New Questionnaire</h1>
          <p className="mt-2 text-gray-600">Start by giving your questionnaire a title and description</p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Questionnaire Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a title for your questionnaire..."
              required
            />

            <Textarea
              label="Description (Optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide a brief description of what this questionnaire is about..."
              rows={4}
            />

            <div className="flex justify-end space-x-4">
              <Link href="/">
                <Button variant="outline">
                  Cancel
                </Button>
              </Link>
              <Button type="submit" disabled={loading || !title.trim()}>
                {loading ? 'Creating...' : 'Create & Add Questions'}
              </Button>
            </div>
          </form>
        </div>
    </div>
  );
}