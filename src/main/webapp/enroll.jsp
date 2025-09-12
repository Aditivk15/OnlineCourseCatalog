<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<html>
<head>
    <title>Enroll</title>
</head>
<body>
    <%@ include file="header.jsp" %>
    <div class="content">
        <h2>Course Enrollment</h2>
        <form>
            <label>Name:</label><br/>
            <input type="text" name="name"/><br/><br/>
            <label>Email:</label><br/>
            <input type="email" name="email"/><br/><br/>
            <label>Course:</label><br/>
            <select name="course">
                <option>Java Programming</option>
                <option>Web Development</option>
                <option>Data Science</option>
                <option>Machine Learning</option>
            </select><br/><br/>
            <input type="submit" value="Enroll"/>
        </form>
    </div>
    <%@ include file="footer.jsp" %>
</body>
</html>
