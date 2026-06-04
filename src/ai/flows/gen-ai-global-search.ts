'use server';
/**
 * @fileOverview A Genkit flow for performing intelligent global search across TeamFlow's mock data.
 *
 * - genAISearch - A function that handles natural language global search queries.
 * - GenAISearchInput - The input type for the genAISearch function.
 * - GenAISearchOutput - The return type for the genAISearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Import mock data directly, assuming it's JSON and can be imported as such.
// These paths are relative to the 'src/ai/flows' directory.
import usersDataRaw from '../../data/users.json';
import projectsDataRaw from '../../data/data-projects.json'; // Adjusted to match filename from project description
import tasksDataRaw from '../../data/tasks.json';
import messagesDataRaw from '../../data/messages.json';

const GenAISearchInputSchema = z
  .object({
    query: z
      .string()
      .describe('The natural language search query from the user.'),
  })
  .describe('Input schema for the GenAI global search function.');
export type GenAISearchInput = z.infer<typeof GenAISearchInputSchema>;

const GenAISearchOutputSchema = z
  .object({
    users: z
      .array(
        z.object({
          id: z.string().describe('Unique identifier of the user.'),
          name: z.string().describe('Name of the user.'),
          role: z.string().describe('Role of the user (e.g., Developer, Designer).'),
          status: z.string().describe('Online status of the user (e.g., Online, Away).'),
        })
      )
      .describe('List of users matching the search query.'),
    projects: z
      .array(
        z.object({
          id: z.string().describe('Unique identifier of the project.'),
          name: z.string().describe('Name of the project.'),
          description: z.string().describe('Short description of the project.'),
          status: z.string().describe('Current status of the project (e.g., Active, Completed).'),
        })
      )
      .describe('List of projects matching the search query.'),
    tasks: z
      .array(
        z.object({
          id: z.string().describe('Unique identifier of the task.'),
          name: z.string().describe('Name or title of the task.'),
          description: z.string().describe('Detailed description of the task.'),
          priority: z.string().describe('Priority level of the task (e.g., High, Medium, Low).'),
          status: z.string().describe('Current status of the task (e.g., Backlog, In Progress).'),
        })
      )
      .describe('List of tasks matching the search query.'),
    messages: z
      .array(
        z.object({
          id: z.string().describe('Unique identifier of the message.'),
          senderId: z.string().describe('ID of the user who sent the message.'),
          channelId: z.string().describe('ID of the channel where the message was sent.'),
          content: z.string().describe('The content of the message.'),
        })
      )
      .describe('List of messages matching the search query.'),
  })
  .describe('Output schema for the GenAI global search results.');
export type GenAISearchOutput = z.infer<typeof GenAISearchOutputSchema>;

const searchPrompt = ai.definePrompt({
  name: 'globalSearchPrompt',
  input: {schema: GenAISearchInputSchema.extend({
    usersData: z.string().describe('JSON string of all available user data.'),
    projectsData: z.string().describe('JSON string of all available project data.'),
    tasksData: z.string().describe('JSON string of all available task data.'),
    messagesData: z.string().describe('JSON string of all available message data.'),
  })},
  output: {schema: GenAISearchOutputSchema},
  prompt: `You are an intelligent search assistant for a team collaboration platform called TeamFlow.
Your goal is to help users quickly find relevant information across the platform based on their natural language queries.
You have access to the following mock data, provided as JSON strings:

<users_data>
{{{usersData}}}
</users_data>

<projects_data>
{{{projectsData}}}
</projects_data>

<tasks_data>
{{{tasksData}}}
</tasks_data>

<messages_data>
{{{messagesData}}}
</messages_data>

Based on the user's query: "{{{query}}}", identify and extract the most relevant users, projects, tasks, and messages from the provided data.
Return the results in a structured JSON format as described by the output schema. Ensure all fields required by the schema are present.
If no relevant items are found for a particular category, return an empty array for that category.
Prioritize direct matches and semantic relevance. Focus on the core fields: name, description, content, role, and status for relevance.

Be concise and return only the requested fields for each item in the output schema.
`,
});

const genAISearchFlow = ai.defineFlow(
  {
    name: 'genAISearchFlow',
    inputSchema: GenAISearchInputSchema,
    outputSchema: GenAISearchOutputSchema,
  },
  async input => {
    // Stringify the mock data to pass it as context to the prompt.
    // Using `null, 2` for pretty printing makes the JSON more readable for the LLM.
    const usersData = JSON.stringify(usersDataRaw, null, 2);
    const projectsData = JSON.stringify(projectsDataRaw, null, 2);
    const tasksData = JSON.stringify(tasksDataRaw, null, 2);
    const messagesData = JSON.stringify(messagesDataRaw, null, 2);

    const {output} = await searchPrompt({
      query: input.query,
      usersData,
      projectsData,
      tasksData,
      messagesData,
    });

    if (!output) {
      throw new Error('No output received from the search prompt.');
    }

    return output;
  }
);

export async function genAISearch(input: GenAISearchInput): Promise<GenAISearchOutput> {
  return genAISearchFlow(input);
}
