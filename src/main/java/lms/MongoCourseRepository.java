package lms;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.model.Filters;
import org.bson.Document;

import java.util.ArrayList;
import java.util.List;

public class MongoCourseRepository implements CourseRepository {

    private final MongoCollection<Document> collection;

    public MongoCourseRepository(String connectionString, String databaseName) {
        MongoClient client = MongoClients.create(connectionString);
        this.collection = client.getDatabase(databaseName).getCollection("courses");
    }

    private Document toDocument(Course c) {
        return new Document("id", c.getId())
                .append("title", c.getTitle())
                .append("description", c.getDescription())
                .append("credits", c.getCredits())
                .append("instructor", c.getInstructor());
    }

    private Course toCourse(Document d) {
        return new Course(
                d.getString("id"),
                d.getString("title"),
                d.getString("description"),
                d.getInteger("credits", 0),
                d.getString("instructor")
        );
    }

    @Override
    public void create(Course course) {
        collection.insertOne(toDocument(course));
    }

    @Override
    public Course findById(String id) {
        Document d = collection.find(Filters.eq("id", id)).first();
        return d == null ? null : toCourse(d);
    }

    @Override
    public List<Course> findAll() {
        List<Course> result = new ArrayList<>();
        for (Document d : collection.find()) {
            result.add(toCourse(d));
        }
        return result;
    }

    @Override
    public void update(Course course) {
        collection.replaceOne(Filters.eq("id", course.getId()), toDocument(course));
    }

    @Override
    public void delete(String id) {
        collection.deleteOne(Filters.eq("id", id));
    }
}