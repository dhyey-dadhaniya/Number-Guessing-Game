# Number Guessing Game - Spring Boot

A Number Guessing Game built with Spring Boot and Maven.

## Prerequisites
- Java JDK 17 or higher installed
- MySQL database (if using database features)
- Maven 3.6+ (or use Maven Wrapper included)

## Quick Start

### Single Command to Run:
```bash
mvn spring-boot:run
```

Or using Maven Wrapper (no Maven installation needed):
```bash
# Windows
.\mvnw.cmd spring-boot:run

# Linux/Mac
./mvnw spring-boot:run
```

### Access the Game:
Once the application starts, open your browser and go to:
**http://localhost:8080**

You'll see a beautiful web interface where you can play the Number Guessing Game!

## Setup

### 1. Database Setup (if using database)
```bash
# Create database
mysql -u root -p
CREATE DATABASE guessing_game_db;

# Run the schema.sql file in MySQL
mysql -u root -p guessing_game_db < schema.sql
```

### 2. Configure Database Connection
Edit `src/main/resources/application.properties` and update:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/guessing_game_db
spring.datasource.username=root
spring.datasource.password=your_password
```

## How to Run

### Option 1: Maven Command (Recommended)
```bash
mvn spring-boot:run
```

### Option 2: Maven Wrapper (No Maven Installation Required)
```bash
# Windows
.\mvnw.cmd spring-boot:run

# Linux/Mac  
./mvnw spring-boot:run
```

### Option 3: Build JAR and Run
```bash
# Build the project
mvn clean package

# Run the JAR
java -jar target/number-guessing-game-1.0.0.jar
```

### Option 4: Using IDE
- **IntelliJ IDEA**: Right-click `pom.xml` → Maven → Reload Project, then run `NumberGuessingGame.java`
- **Eclipse**: Import as Maven Project, then run `NumberGuessingGame.java`
- **VS Code**: Install Java Extension Pack, open project, run from Run menu

## Project Structure
```
NumberGuessingGame/
├── pom.xml                              ← Maven configuration
├── mvnw.cmd                             ← Maven wrapper (Windows)
├── schema.sql                           ← Run this in MySQL first
├── README.md
└── src/
    └── main/
        ├── java/
        │   └── com/
        │       └── game/
        │           ├── NumberGuessingGame.java ← Main Spring Boot application
        │           ├── db/
        │           │   └── DatabaseManager.java
        │           ├── dao/
        │           │   └── PlayerDAO.java
        │           ├── logic/
        │           │   └── GameLogic.java
        │           └── model/
        │               └── Player.java
        └── resources/
            ├── application.properties    ← Spring Boot configuration
            └── static/                  ← Frontend files
                ├── index.html          ← Main game page
                ├── style.css           ← Styling
                └── script.js           ← Game logic (frontend)
```

## Maven Commands

```bash
# Clean build
mvn clean

# Compile
mvn compile

# Run tests
mvn test

# Package JAR
mvn package

# Run application
mvn spring-boot:run

# Skip tests and build
mvn clean package -DskipTests
```

## Troubleshooting

### "JAVA_HOME not found"
- Set JAVA_HOME environment variable to your JDK installation path
- Example: `set JAVA_HOME=C:\Program Files\Java\jdk-17`

### "Cannot connect to database"
- **Note**: Database is optional! The game works without MySQL.
- If you want to use database features, make sure MySQL is running
- Uncomment database settings in `application.properties`
- Remove the `spring.autoconfigure.exclude` line for datasource
- Check database credentials in `application.properties`
- Verify database exists: `CREATE DATABASE guessing_game_db;`

### "Maven not found"
- Use Maven Wrapper: `.\mvnw.cmd` instead of `mvn`
- Or install Maven: https://maven.apache.org/download.cgi

### Port already in use
- Change port in `application.properties`: `server.port=8081`
