'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Wand2, PlusCircle, Loader2 } from 'lucide-react';
import TaskForm from './task-form';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { useTasks } from '@/hooks/use-tasks';
import { aiTaskPrioritizationSuggestion } from '@/ai/flows/ai-task-prioritization-suggestion';
import { writeBatch, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function TaskActions() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isPrioritizing, setIsPrioritizing] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();
  const { tasks } = useTasks();

  const handlePrioritize = async () => {
    if (!user) return;
    setIsPrioritizing(true);
    try {
      const tasksToPrioritize = tasks
        .filter(task => task.status !== 'Completed')
        .map(({ id, title, description, dueDate, category, status }) => ({
            id, title, description, dueDate, category, status
        }));
      
      if (tasksToPrioritize.length === 0) {
        toast({ title: 'No tasks to prioritize', description: 'All your tasks are completed!' });
        return;
      }

      const result = await aiTaskPrioritizationSuggestion({ tasks: tasksToPrioritize });

      const batch = writeBatch(db);
      result.prioritizedTasks.forEach(pTask => {
        const taskRef = doc(db, 'tasks', pTask.id);
        batch.update(taskRef, { priorityOrder: pTask.priorityOrder });
      });
      await batch.commit();

      toast({
        title: 'Tasks Prioritized by AI',
        description: result.rationale,
      });

    } catch (error) {
      console.error("AI Prioritization failed", error);
      toast({
        variant: 'destructive',
        title: 'Prioritization Failed',
        description: 'Could not get AI suggestion. Please try again.',
      });
    } finally {
      setIsPrioritizing(false);
    }
  };


  return (
    <>
      <div className="flex items-center gap-2">
        <div className="flex-1">
            <h1 className="font-semibold text-lg md:text-2xl">Tasks</h1>
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="sm" variant="outline" className="h-8 gap-1" disabled={isPrioritizing}>
              {isPrioritizing ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                  <Wand2 className="h-3.5 w-3.5" />
              )}
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Prioritize with AI
              </span>
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Prioritize with AI?</AlertDialogTitle>
              <AlertDialogDescription>
                This will analyze your non-completed tasks and suggest a new priority order. This action will overwrite any existing manual priorities.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handlePrioritize}>Continue</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Button size="sm" className="h-8 gap-1" onClick={() => setIsFormOpen(true)}>
          <PlusCircle className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            Add Task
          </span>
        </Button>
      </div>
      <TaskForm open={isFormOpen} onOpenChange={setIsFormOpen} />
    </>
  );
}
