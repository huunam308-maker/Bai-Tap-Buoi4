import * as courses from "../services/courseService.js";

function detail(req, res) {
    const course = courses.findCourseById(req.params.id);

    if (!course) {
        return res.status(404).json({
            error: "Không tìm thấy khóa học"
        });
    }

    res.json(course);
}

function create(req, res) {
    const title = req.body?.title;

    if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            error: "Tên khóa học là bắt buộc"
        });
    }

    const course = courses.createCourse(title.trim());

    res.status(201).json(course);
}

export { detail, create };