"use client"

import { useState } from 'react';
import { useAppContext } from '@/context/AppContext';

export const useAiGenerator = () => {
    const { useCredit, setCredits } = useAppContext();
    const [isProcessing, setIsProcessing] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    const generate = async (prompt: string, type: string = 'image') => {
        setIsProcessing(true);
        setError(null);

        // Optimistic Update: Deduct 1 credit immediately
        useCredit(1);

        try {
            const response = await fetch('/api/ai/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt, type }),
            });

            const json = await response.json();

            if (response.status === 201 && json.status === "success") {
                setResult(json.data);
                // Actual state update with server data
                setCredits(json.user_context.credits_remaining);
                return json.data;
            } else {
                throw new Error(json.message || "Generation failed");
            }
        } catch (err: any) {
            console.error("AI Generation Error:", err);
            setError(err.message);
            // Rollback: In a real app, you'd add the credit back if the server failed
            // For this prototype, we just log the error
            return null;
        } finally {
            setIsProcessing(false);
        }
    };

    return { generate, isProcessing, result, error };
};
