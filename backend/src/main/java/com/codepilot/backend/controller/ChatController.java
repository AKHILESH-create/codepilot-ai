
package com.codepilot.backend.controller;

import com.codepilot.backend.service.GeminiService;
import com.google.genai.errors.ApiException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "http://localhost:5173")
public class ChatController {

    private final GeminiService geminiService;

    public ChatController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> chat(
            @RequestBody Map<String, String> request) {

        String message = request.get("message");

        if (message == null || message.isBlank()) {
            return ResponseEntity.badRequest().body(
                    Map.of("message", "Please enter a coding question.")
            );
        }

        try {
            String reply = geminiService.generateResponse(message);

            return ResponseEntity.ok(
                    Map.of("reply", reply)
            );

        } catch (ApiException exception) {

            String details = exception.getMessage();

            String userMessage;

            if (details != null &&
                    (details.contains("429")
                            || details.contains("RESOURCE_EXHAUSTED")
                            || details.toLowerCase().contains("quota"))) {

                userMessage =
                        "Gemini's daily request limit has been reached. "
                                + "Please try again after your quota resets.";

            } else {

                userMessage =
                        "The AI service is temporarily unavailable. "
                                + "Please try again later.";
            }

            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body(Map.of("message", userMessage));

        } catch (RuntimeException exception) {

            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body(Map.of(
                            "message",
                            "Sorry, the AI service is temporarily unavailable. Please try again later."
                    ));
        }
    }
}
