package lms;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

public class PostgresCourseRepository implements CourseRepository {

    private final String url;
    private final String user;
    private final String password;

    public PostgresCourseRepository(String url, String user, String password) {
        this.url = url;
        this.user = user;
        this.password = password;
    }

    private Connection connect() throws SQLException {
        return DriverManager.getConnection(url, user, password);
    }

    private Course mapRow(ResultSet rs) throws SQLException {
        return new Course(
                rs.getString("id"),
                rs.getString("title"),
                rs.getString("description"),
                rs.getInt("credits"),
                rs.getString("instructor")
        );
    }

    @Override
    public void create(Course course) {
        String sql = "INSERT INTO courses (id, title, description, credits, instructor) VALUES (?, ?, ?, ?, ?)";
        try (Connection conn = connect(); PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, course.getId());
            ps.setString(2, course.getTitle());
            ps.setString(3, course.getDescription());
            ps.setInt(4, course.getCredits());
            ps.setString(5, course.getInstructor());
            ps.executeUpdate();
        } catch (SQLException e) {
            throw new RuntimeException("Postgres create error: " + e.getMessage(), e);
        }
    }

    @Override
    public Course findById(String id) {
        String sql = "SELECT * FROM courses WHERE id = ?";
        try (Connection conn = connect(); PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    return mapRow(rs);
                }
                return null;
            }
        } catch (SQLException e) {
            throw new RuntimeException("Postgres findById error: " + e.getMessage(), e);
        }
    }

    @Override
    public List<Course> findAll() {
        String sql = "SELECT * FROM courses";
        List<Course> result = new ArrayList<>();
        try (Connection conn = connect();
             PreparedStatement ps = conn.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                result.add(mapRow(rs));
            }
            return result;
        } catch (SQLException e) {
            throw new RuntimeException("Postgres findAll error: " + e.getMessage(), e);
        }
    }

    @Override
    public void update(Course course) {
        String sql = "UPDATE courses SET title = ?, description = ?, credits = ?, instructor = ? WHERE id = ?";
        try (Connection conn = connect(); PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, course.getTitle());
            ps.setString(2, course.getDescription());
            ps.setInt(3, course.getCredits());
            ps.setString(4, course.getInstructor());
            ps.setString(5, course.getId());
            ps.executeUpdate();
        } catch (SQLException e) {
            throw new RuntimeException("Postgres update error: " + e.getMessage(), e);
        }
    }

    @Override
    public void delete(String id) {
        String sql = "DELETE FROM courses WHERE id = ?";
        try (Connection conn = connect(); PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, id);
            ps.executeUpdate();
        } catch (SQLException e) {
            throw new RuntimeException("Postgres delete error: " + e.getMessage(), e);
        }
    }
}