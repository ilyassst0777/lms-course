package lms;

import java.util.List;

/**
 * Interface = list of promises.
 * It says WHAT can be done with courses, but not HOW.
 * HOW is decided by PostgresCourseRepository and MongoCourseRepository.
 */
public interface CourseRepository {

    void create(Course course);

    Course findById(String id);

    List<Course> findAll();

    void update(Course course);

    void delete(String id);
}