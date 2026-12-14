package lms;

import java.util.UUID;

public class Main {

    // CHANGE ONLY THIS LINE: "postgres" or "mongo"
    private static final String DB = "mongo";

    // The MongoDB connection string contains a password, so it is NOT stored in the code.
    // It is read from the environment variable MONGO_URI.
    private static final String MONGO_URI = System.getenv("MONGO_URI");

    private static CourseRepository createRepository() {
        if (DB.equals("mongo")) {
            if (MONGO_URI == null || MONGO_URI.isEmpty()) {
                throw new IllegalStateException("Environment variable MONGO_URI is not set");
            }
            return new MongoCourseRepository(MONGO_URI, "lms_db");
        }
        return new PostgresCourseRepository(
                "jdbc:postgresql://localhost:5432/lms_db", "postgres", "cisco");
    }

    public static void main(String[] args) {

        CourseRepository repo = createRepository();
        System.out.println("Using database: " + DB);

        // 1. CREATE
        String id = UUID.randomUUID().toString();
        repo.create(new Course(id, "Java Basics", "Intro to Java", 5, "Celal Ceken"));
        System.out.println("Created: " + repo.findById(id));

        // 2. UPDATE
        repo.update(new Course(id, "Java Advanced", "OOP and patterns", 6, "Celal Ceken"));
        System.out.println("Updated: " + repo.findById(id));

        // 3. READ ALL
        System.out.println("All courses:");
        for (Course c : repo.findAll()) {
            System.out.println("  " + c);
        }

        // 4. DELETE
        repo.delete(id);
        System.out.println("After delete: " + repo.findById(id));
    }
}