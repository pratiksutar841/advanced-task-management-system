'use server';
/**
 * @fileOverview This file implements an AI-powered task prioritization tool.
 *
 * - aiTaskPrioritizationSuggestion - A function that suggests an optimal priority order for tasks.
 * - AiTaskPrioritizationSuggestionInput - The input type for the aiTaskPrioritizationSuggestion function.
 * - AiTaskPrioritizationSuggestionOutput - The return type for the aiTaskPrioritizationSuggestion function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiTaskPrioritizationSuggestionInputSchema = z.object({
  tasks: z.array(z.object({
    id: z.string().describe('Unique identifier for the task.'),
    title: z.string().describe('The title of the task.'),
    description: z.string().describe('A detailed description of the task.'),
    dueDate: z.string().describe('The due date of the task in YYYY-MM-DD format.'),
    category: z.string().describe('The category the task belongs to (e.g., Work, Personal, Urgent).'),
    status: z.string().describe("The current status of the task (e.g., 'To Do', 'In Progress', 'Completed')."),
  })).describe('An array of tasks to be prioritized. Tasks with status \'Completed\' will be excluded from prioritization.'),
});
export type AiTaskPrioritizationSuggestionInput = z.infer<typeof AiTaskPrioritizationSuggestionInputSchema>;

const AiTaskPrioritizationSuggestionOutputSchema = z.object({
  prioritizedTasks: z.array(z.object({
    id: z.string().describe('The unique identifier of the task.'),
    priorityOrder: z.number().int().positive().describe('The priority order of the task, where 1 is the highest priority.'),
  })).describe('An ordered list of task IDs with their suggested priority.'),
  rationale: z.string().describe('A clear explanation of the suggested prioritization, justifying the order based on task details, deadlines, and other relevant factors.'),
});
export type AiTaskPrioritizationSuggestionOutput = z.infer<typeof AiTaskPrioritizationSuggestionOutputSchema>;

export async function aiTaskPrioritizationSuggestion(input: AiTaskPrioritizationSuggestionInput): Promise<AiTaskPrioritizationSuggestionOutput> {
  return aiTaskPrioritizationSuggestionFlow(input);
}

const aiTaskPrioritizationSuggestionPrompt = ai.definePrompt({
  name: 'aiTaskPrioritizationSuggestionPrompt',
  input: { schema: AiTaskPrioritizationSuggestionInputSchema },
  output: { schema: AiTaskPrioritizationSuggestionOutputSchema },
  prompt: `You are an intelligent task prioritization assistant. Your goal is to analyze a list of tasks and suggest an optimal priority order, helping the user efficiently focus on the most critical work.

Consider the following factors for prioritization:
- **Due Dates:** Tasks with closer due dates generally have higher priority. Consider tasks due sooner as more critical.
- **Description:** Understand the complexity, dependencies, and importance from the description. More complex or impactful tasks might warrant higher priority.
- **Category:** Some categories might implicitly suggest higher urgency (e.g., "Urgent", "Work-Critical").
- **Status:** Only tasks that are 'To Do' or 'In Progress' should be prioritized. 'Completed' tasks should be excluded from the prioritization output.

Here are the tasks you need to prioritize:

{{#each tasks}}
{{#if (ne status "Completed")}}
---
Task ID: {{{id}}}
Title: {{{title}}}
Description: {{{description}}}
Due Date: {{{dueDate}}}
Category: {{{category}}}
Status: {{{status}}}
---
{{/if}}
{{/each}}

Please provide the prioritized list of tasks (excluding any 'Completed' tasks) and a detailed rationale for your prioritization. The priorityOrder should be 1 for the highest priority, 2 for the next, and so on. Ensure that the \