package lms;

public class Course {
    private String id;
    private String title;
    private String description;
    private int credits;
    private String instructor;

    public Course() {
    }

    public Course(String id, String title, String description, int credits, String instructor) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.credits = credits;
        this.instructor = instructor;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public int getCredits() { return credits; }
    public void setCredits(int credits) { this.credits = credits; }

    public String getInstructor() { return instructor; }
    public void setInstructor(String instructor) { this.instructor = instructor; }

    @Override
    public String toString() {
        return "Course{id='" + id + "', title='" + title + "', description='" + description
                + "', credits=" + credits + ", instructor='" + instructor + "'}";
    }
}