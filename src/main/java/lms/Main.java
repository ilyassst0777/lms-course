package lms;

import java.util.UUID;

public class Main {

    // The MongoDB connection string contains a password, so it is NOT stored in the code.
    // It is read from the environment variable MONGO_URI.
    private static final String MONGO_URI = System.getenv("MONGO_URI");

    // db is "postgres" or "mongo". Only this method knows which database is used.
    private static CourseRepository createRepository(String db) {
        if (db.equals("mongo")) {
            if (MONGO_URI == null || MONGO_URI.isEmpty()) {
                throw new IllegalStateException("Environment variable MONGO_URI is not set");
            }
            return new MongoCourseRepository(MONGO_URI, "lms_db");
        }
        if (db.equals("postgres")) {
            return new PostgresCourseRepository(
                    "jdbc:postgresql://localhost:5432/lms_db", "postgres", "cisco");
        }
        throw new IllegalArgumentException("Use: postgres or mongo");
    }

    public static void main(String[] args) {

        // The database is chosen from the command line: "postgres" (default) or "mongo".
        // The code below works only through the CourseRepository interface.
        String db = args.length > 0 ? args[0] : "postgres";

        CourseRepository repo = createRepository(db);
        System.out.println("Using database: " + db);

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