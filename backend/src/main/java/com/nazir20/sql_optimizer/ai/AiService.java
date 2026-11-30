package com.nazir20.sql_optimizer.ai;

import com.nazir20.sql_optimizer.ai.prompt.OptimizationPrompt;
import com.nazir20.sql_optimizer.dto.response.OptimizationResponse;
import com.nazir20.sql_optimizer.exception.AiServiceException;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AiService {

    private final ChatClient chatClient;
    private final OptimizationPrompt optimizationPrompt;

    public String generateResponse(String userPrompt) {
        return chatClient.prompt()
                .system(optimizationPrompt.getSystemPrompt())
                .user(userPrompt)
                .call()
                .content();
    }

    public OptimizationResponse generateOptimizationResponse(String userPrompt) {

        try {
            return chatClient.prompt()
                    .system(optimizationPrompt.getSystemPrompt())
                    .user(userPrompt)
                    .call()
                    .entity(OptimizationResponse.class);

        } catch (Exception exception) {
            throw new AiServiceException(
                    "Failed to generate SQL optimization response",
                    exception
            );
        }
    }
}
