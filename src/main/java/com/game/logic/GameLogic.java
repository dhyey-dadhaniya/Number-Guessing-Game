package com.game.logic;

import org.springframework.stereotype.Component;
import java.util.HashMap;
import java.util.Map;
import java.util.Random;
import java.util.UUID;

/**
 * Core game logic for number guessing
 */
@Component
public class GameLogic {
    
    private final Map<String, GameSession> sessions = new HashMap<>();
    private final Random random = new Random();
    
    public static class GameSession {
        private int secretNumber;
        private int attempts;
        private int maxAttempts;
        private String gameId;
        private boolean gameWon;
        
        public GameSession(int min, int max, int maxAttempts) {
            this.secretNumber = new Random().nextInt(max - min + 1) + min;
            this.attempts = 0;
            this.maxAttempts = maxAttempts;
            this.gameId = UUID.randomUUID().toString();
            this.gameWon = false;
        }
        
        // Getters and setters
        public int getSecretNumber() { return secretNumber; }
        public int getAttempts() { return attempts; }
        public void incrementAttempts() { this.attempts++; }
        public int getMaxAttempts() { return maxAttempts; }
        public String getGameId() { return gameId; }
        public boolean isGameWon() { return gameWon; }
        public void setGameWon(boolean gameWon) { this.gameWon = gameWon; }
    }
    
    public GameSession startNewGame(int min, int max, int maxAttempts) {
        GameSession session = new GameSession(min, max, maxAttempts);
        sessions.put(session.getGameId(), session);
        return session;
    }
    
    public Map<String, Object> makeGuess(String gameId, int guess) {
        GameSession session = sessions.get(gameId);
        if (session == null) {
            return Map.of("error", "Game session not found");
        }
        
        if (session.isGameWon()) {
            return Map.of("message", "You already won this game!", "won", true);
        }
        
        if (session.getAttempts() >= session.getMaxAttempts()) {
            return Map.of(
                "message", "Game over! You've reached max attempts. The number was: " + session.getSecretNumber(),
                "won", false,
                "gameOver", true,
                "secretNumber", session.getSecretNumber()
            );
        }
        
        session.incrementAttempts();
        int secretNumber = session.getSecretNumber();
        int attemptsLeft = session.getMaxAttempts() - session.getAttempts();
        
        if (guess == secretNumber) {
            session.setGameWon(true);
            return Map.of(
                "message", "Congratulations! You guessed it right!",
                "won", true,
                "attempts", session.getAttempts(),
                "secretNumber", secretNumber
            );
        } else if (guess < secretNumber) {
            return Map.of(
                "message", "Too low! Try a higher number.",
                "hint", "higher",
                "attempts", session.getAttempts(),
                "attemptsLeft", attemptsLeft,
                "won", false
            );
        } else {
            return Map.of(
                "message", "Too high! Try a lower number.",
                "hint", "lower",
                "attempts", session.getAttempts(),
                "attemptsLeft", attemptsLeft,
                "won", false
            );
        }
    }
    
    public GameSession getSession(String gameId) {
        return sessions.get(gameId);
    }
}
