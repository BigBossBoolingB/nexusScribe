'use server';

import { aiWritingCopilotSuggestions, type AiWritingCopilotSuggestionsInput } from '@/ai/flows/ai-writing-copilot-suggestions';

export async function getCopilotSuggestions(input: AiWritingCopilotSuggestionsInput) {
    try {
        const result = await aiWritingCopilotSuggestions(input);
        return result;
    } catch (error) {
        console.error('Co-pilot Error:', error);
        return {
            suggestions: [],
            rephrasedOptions: [],
            plotAssistance: "Sorry, I couldn't generate suggestions at this time. Please try again.",
            characterAssistance: "Sorry, I couldn't generate suggestions at this time. Please try again."
        }
    }
}
