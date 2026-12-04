// One bubble in the chat – freeDate shows the "book this date" button under the answer
export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  freeDate?: string;
};
