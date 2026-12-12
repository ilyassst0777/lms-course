package lms;

import java.util.UUID;

public class Main {

    // CHANGE ONLY THIS LINE: "postgres" or "mongo"
    private static final String DB = "mongo";

    private static final String MONGO_URI =
            "mongodb+srv://lmsuser:WKlpH8WfOZcGG9o5@cluster0.mr2f1fh.mongodb.net/?retryWrites=true&w=majority";

    private static CourseRepository createRepository() {
        if (DB.equals("mongo")) {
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