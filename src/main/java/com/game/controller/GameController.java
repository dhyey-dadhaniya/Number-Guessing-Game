package com.game.controller;

import com.game.logic.GameLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * REST controller for the Number Guessing Game
 */
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class GameController {

    @Autowired
    private GameLogic gameLogic;

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of(
            "status", "UP",
            "message", "Number Guessing Game is running!"
        );
    }

    @PostMapping("/game/start")
    public ResponseEntity<Map<String, Object>> startGame(
            @RequestParam(defaultValue = "1") int min,
            @RequestParam(defaultValue = "100") int max,
            @RequestParam(defaultValue = "10") int maxAttempts) {
        
        GameLogic.GameSession session = gameLogic.startNewGame(min, max, maxAttempts);
        
        return ResponseEntity.ok(Map.of(
            "gameId", session.getGameId(),
            "message", "Game started! Guess a number between " + min + " and " + max,
            "range", Map.of("min", min, "max", max),
            "maxAttempts", maxAttempts
        ));
    }

    @PostMapping("/game/guess")
    public ResponseEntity<Map<String, Object>> makeGuess(
            @RequestParam String gameId,
            @RequestParam int guess) {
        
        Map<String, Object> result = gameLogic.makeGuess(gameId, guess);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/game/{gameId}")
    public ResponseEntity<Map<String, Object>> getGameStatus(@PathVariable String gameId) {
        GameLogic.GameSession session = gameLogic.getSession(gameId);
        if (session == null) {
            return ResponseEntity.notFound().build();
        }
        
        return ResponseEntity.ok(Map.of(
            "gameId", session.getGameId(),
            "attempts", session.getAttempts(),
            "maxAttempts", session.getMaxAttempts(),
            "won", session.isGameWon()
        ));
    }
}
